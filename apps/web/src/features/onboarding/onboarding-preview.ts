import type { BreakRhythm, OnboardingDraft, WellnessGoal, WorkMode, WorkStyle } from './onboarding.types';

// Mirrors apps/web/src/modules/user-preferences/user-preferences.recommendation.ts
// (same rule tables, same math) using local string types instead of Prisma enums,
// so it's safe to run in the browser. Display-only: the real, authoritative values
// always come back from POST /onboarding-responses/submit. Keep the two in sync if
// the backend's rules ever change.

interface Rhythm {
  focusDurationMinutes: number;
  shortBreakDurationMinutes: number;
}

const PRESET_RHYTHMS: Record<'FOCUS_25' | 'FOCUS_45' | 'FOCUS_60', Rhythm> = {
  FOCUS_25: { focusDurationMinutes: 25, shortBreakDurationMinutes: 5 },
  FOCUS_45: { focusDurationMinutes: 45, shortBreakDurationMinutes: 10 },
  FOCUS_60: { focusDurationMinutes: 60, shortBreakDurationMinutes: 15 },
};

const SMART_RHYTHM_BY_WORK_STYLE: Record<WorkStyle, Rhythm> = {
  CODING: { focusDurationMinutes: 50, shortBreakDurationMinutes: 10 },
  DEEP_FOCUS: { focusDurationMinutes: 60, shortBreakDurationMinutes: 15 },
  MEETINGS_HEAVY: { focusDurationMinutes: 25, shortBreakDurationMinutes: 5 },
  CREATIVE: { focusDurationMinutes: 45, shortBreakDurationMinutes: 10 },
  MIXED: { focusDurationMinutes: 45, shortBreakDurationMinutes: 10 },
};

const STRETCH_INTERVAL_BY_WORK_MODE: Record<WorkMode, number> = {
  REMOTE: 60,
  FREELANCE: 60,
  HYBRID: 75,
  OFFICE: 90,
};

const DEFAULT_RHYTHM: Rhythm = { focusDurationMinutes: 50, shortBreakDurationMinutes: 10 };
const EYE_REST_SCREEN_HEAVY = 25;
const EYE_REST_DEFAULT = 40;
const STRETCH_POSTURE_BONUS = 30;
const STRETCH_MINIMUM = 45;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function pickRhythm(breakRhythm: BreakRhythm, workStyle: WorkStyle, customFocusMinutes?: number, customBreakMinutes?: number): Rhythm {
  switch (breakRhythm) {
    case 'FOCUS_25':
    case 'FOCUS_45':
    case 'FOCUS_60':
      return PRESET_RHYTHMS[breakRhythm];
    case 'SMART':
      return SMART_RHYTHM_BY_WORK_STYLE[workStyle];
    case 'CUSTOM':
      return {
        focusDurationMinutes: customFocusMinutes ?? DEFAULT_RHYTHM.focusDurationMinutes,
        shortBreakDurationMinutes: customBreakMinutes ?? DEFAULT_RHYTHM.shortBreakDurationMinutes,
      };
    default:
      return DEFAULT_RHYTHM;
  }
}

export interface PreviewedPreferences {
  focusDurationMinutes: number;
  shortBreakDurationMinutes: number;
  longBreakDurationMinutes: number;
  longBreakAfterSessions: number;
  eyeRestIntervalMinutes: number | null;
  stretchIntervalMinutes: number;
}

function hasGoal(goals: WellnessGoal[], goal: WellnessGoal) {
  return goals.includes(goal);
}

// draft fields are only guaranteed present once steps 1,3,5 are answered — callers check that first
export function previewPreferences(draft: OnboardingDraft): PreviewedPreferences | null {
  if (!draft.workMode || !draft.workStyle || !draft.breakRhythm) return null;

  const rhythm = pickRhythm(draft.breakRhythm, draft.workStyle, draft.customFocusMinutes, draft.customBreakMinutes);
  const longBreakDurationMinutes = clamp(rhythm.shortBreakDurationMinutes * 2, 15, 30);

  let longBreakAfterSessions = rhythm.focusDurationMinutes >= 60 ? 3 : 4;
  if (hasGoal(draft.wellnessGoals, 'STRESS_LEVEL')) {
    longBreakAfterSessions = Math.max(2, longBreakAfterSessions - 1);
  }

  const isScreenHeavy = hasGoal(draft.wellnessGoals, 'EYE_COMFORT') || draft.workStyle === 'CODING';
  const eyeRest = isScreenHeavy ? EYE_REST_SCREEN_HEAVY : EYE_REST_DEFAULT;
  const eyeRestIntervalMinutes = eyeRest < rhythm.focusDurationMinutes ? eyeRest : null;

  let stretchIntervalMinutes = STRETCH_INTERVAL_BY_WORK_MODE[draft.workMode];
  if (hasGoal(draft.wellnessGoals, 'BACK_POSTURE') || hasGoal(draft.wellnessGoals, 'LONG_SITTING')) {
    stretchIntervalMinutes = Math.max(STRETCH_MINIMUM, stretchIntervalMinutes - STRETCH_POSTURE_BONUS);
  }

  return {
    focusDurationMinutes: rhythm.focusDurationMinutes,
    shortBreakDurationMinutes: rhythm.shortBreakDurationMinutes,
    longBreakDurationMinutes,
    longBreakAfterSessions,
    eyeRestIntervalMinutes,
    stretchIntervalMinutes,
  };
}
