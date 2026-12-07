'use client';

import type { SubmitOnboardingResponseResultDTO } from '@/modules/onboarding-responses/onboarding-responses.service';
import { ApiClientError } from '@/lib/api/client';
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef } from 'react';
import { getOnboardingResponse, saveOnboardingResponse, submitOnboarding } from './onboarding.api';
import { validateStep, type StepFieldErrors, type StepNumber } from './onboarding.schema';
import { EMPTY_DRAFT, OnboardingDraft, TOTAL_STEPS } from './onboarding.types';

interface State {
  draft: OnboardingDraft;
  currentStep: number;
  stepErrors: StepFieldErrors;
  isHydrating: boolean;
  isSubmitting: boolean;
  submitError: string | null;
  result: SubmitOnboardingResponseResultDTO | null;
}

type Action =
  | { type: 'HYDRATE'; draft: OnboardingDraft }
  | { type: 'SET_FIELD'; patch: Partial<OnboardingDraft> }
  | { type: 'SET_STEP'; step: number }
  | { type: 'SET_STEP_ERRORS'; errors: StepFieldErrors }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS'; result: SubmitOnboardingResponseResultDTO }
  | { type: 'SUBMIT_ERROR'; message: string };

const initialState: State = {
  draft: EMPTY_DRAFT,
  currentStep: 1,
  stepErrors: {},
  isHydrating: true,
  isSubmitting: false,
  submitError: null,
  result: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, draft: action.draft, isHydrating: false };
    case 'SET_FIELD':
      return { ...state, draft: { ...state.draft, ...action.patch } };
    case 'SET_STEP':
      return { ...state, currentStep: action.step, stepErrors: {} };
    case 'SET_STEP_ERRORS':
      return { ...state, stepErrors: action.errors };
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, submitError: null };
    case 'SUBMIT_SUCCESS':
      return { ...state, isSubmitting: false, result: action.result };
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, submitError: action.message };
    default:
      return state;
  }
}

interface OnboardingContextValue extends State {
  setField: (patch: Partial<OnboardingDraft>) => void;
  goNext: () => Promise<boolean>;
  goBack: () => void;
  jumpToStep: (step: number) => void;
  skipWellnessGoals: () => void;
  submit: () => Promise<SubmitOnboardingResponseResultDTO | null>;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ initialStep, children }: { initialStep: number; children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { ...initialState, currentStep: initialStep });
  const stateRef = useRef(state);
  useLayoutEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    getOnboardingResponse()
      .then((response) => {
        if (!response) {
          dispatch({ type: 'HYDRATE', draft: EMPTY_DRAFT });
          return;
        }

        dispatch({
          type: 'HYDRATE',
          draft: {
            workMode: response.workMode,
            workStartTime: response.workStartTime,
            workEndTime: response.workEndTime,
            workingDays: response.workingDays,
            timezone: response.timezone,
            workStyle: response.workStyle,
            wellnessGoals: response.wellnessGoals,
            breakRhythm: response.breakRhythm,
            customFocusMinutes: response.customFocusMinutes ?? undefined,
            customBreakMinutes: response.customBreakMinutes ?? undefined,
            reminderStyle: response.reminderStyle,
          },
        });
      })
      .catch(() => {
        // no prior answers (or a transient fetch failure) just starts from a blank draft
        dispatch({ type: 'HYDRATE', draft: EMPTY_DRAFT });
      });
  }, []);

  const setField = useCallback((patch: Partial<OnboardingDraft>) => {
    dispatch({ type: 'SET_FIELD', patch });
  }, []);

  const goNext = useCallback(async () => {
    const { currentStep, draft } = stateRef.current;

    if (currentStep <= 6) {
      const errors = validateStep(currentStep as StepNumber, draft);
      if (errors) {
        dispatch({ type: 'SET_STEP_ERRORS', errors });
        return false;
      }
    }

    // every required field is finally present once step 6 is answered — this is the
    // earliest point the backend's full-schema PUT can succeed, so save here once
    if (currentStep === 6) {
      saveOnboardingResponse(draft).catch(() => {
        // best-effort durability save; the wizard still works from in-memory state if this fails
      });
    }

    dispatch({ type: 'SET_STEP', step: Math.min(currentStep + 1, TOTAL_STEPS) });
    return true;
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'SET_STEP', step: Math.max(stateRef.current.currentStep - 1, 1) });
  }, []);

  const jumpToStep = useCallback((step: number) => {
    dispatch({ type: 'SET_STEP', step: Math.min(Math.max(step, 1), TOTAL_STEPS) });
  }, []);

  const skipWellnessGoals = useCallback(() => {
    dispatch({ type: 'SET_FIELD', patch: { wellnessGoals: [] } });
    dispatch({ type: 'SET_STEP', step: 5 });
  }, []);

  const submit = useCallback(async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      const result = await submitOnboarding(stateRef.current.draft);
      dispatch({ type: 'SUBMIT_SUCCESS', result });
      return result;
    } catch (error) {
      const message = error instanceof ApiClientError ? error.message : 'Something went wrong. Please try again.';
      dispatch({ type: 'SUBMIT_ERROR', message });
      return null;
    }
  }, []);

  const value = useMemo<OnboardingContextValue>(
    () => ({ ...state, setField, goNext, goBack, jumpToStep, skipWellnessGoals, submit }),
    [state, setField, goNext, goBack, jumpToStep, skipWellnessGoals, submit],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);

  if (!context) {
    throw new Error('useOnboarding must be used inside <OnboardingProvider>');
  }

  return context;
}
