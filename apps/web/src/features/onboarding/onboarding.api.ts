import { apiFetch } from '@/lib/api/client';
import type { OnboardingResponseDTO } from '@/modules/onboarding-responses/dto/onboarding-responses.dto';
import type { SubmitOnboardingResponseResultDTO } from '@/modules/onboarding-responses/onboarding-responses.service';
import { OnboardingDraft, BreakRhythm, ReminderStyle, Weekday, WellnessGoal, WorkMode, WorkStyle } from './onboarding.types';

// The request body shape the backend's zod schema accepts. Unlike UpsertOnboardingResponseInputDTO
// (the post-transform shape the repository stores), customFocusMinutes/customBreakMinutes must be
// omitted — not null — when breakRhythm isn't CUSTOM; z.number().optional() rejects null outright.
interface OnboardingSubmitPayload {
  workMode: WorkMode;
  workStartTime: string;
  workEndTime: string;
  workingDays: Weekday[];
  timezone: string;
  workStyle: WorkStyle;
  wellnessGoals: WellnessGoal[];
  breakRhythm: BreakRhythm;
  customFocusMinutes?: number;
  customBreakMinutes?: number;
  reminderStyle: ReminderStyle;
}

export function toSubmitPayload(draft: OnboardingDraft): OnboardingSubmitPayload {
  const isCustom = draft.breakRhythm === 'CUSTOM';

  return {
    workMode: draft.workMode!,
    workStartTime: draft.workStartTime!,
    workEndTime: draft.workEndTime!,
    workingDays: draft.workingDays,
    timezone: draft.timezone!,
    workStyle: draft.workStyle!,
    wellnessGoals: draft.wellnessGoals,
    breakRhythm: draft.breakRhythm!,
    customFocusMinutes: isCustom ? draft.customFocusMinutes : undefined,
    customBreakMinutes: isCustom ? draft.customBreakMinutes : undefined,
    reminderStyle: draft.reminderStyle!,
  };
}

export function getOnboardingResponse() {
  return apiFetch<OnboardingResponseDTO | null>('/onboarding-responses');
}

export function saveOnboardingResponse(draft: OnboardingDraft) {
  return apiFetch<OnboardingResponseDTO>('/onboarding-responses', {
    method: 'PUT',
    body: JSON.stringify(toSubmitPayload(draft)),
  });
}

export function submitOnboarding(draft: OnboardingDraft) {
  return apiFetch<SubmitOnboardingResponseResultDTO>('/onboarding-responses/submit', {
    method: 'POST',
    body: JSON.stringify(toSubmitPayload(draft)),
  });
}
