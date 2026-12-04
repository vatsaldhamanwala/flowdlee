// Mirrors the Prisma enums in schema.prisma. Kept as plain string unions (not
// imported from @/generated/prisma) so this file stays safe to import from
// client components without pulling the Prisma Client runtime into the browser bundle.

export type WorkMode = 'REMOTE' | 'OFFICE' | 'HYBRID' | 'FREELANCE';

export type Weekday = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';

export type WorkStyle = 'CODING' | 'DEEP_FOCUS' | 'MEETINGS_HEAVY' | 'CREATIVE' | 'MIXED';

export type WellnessGoal = 'EYE_COMFORT' | 'BACK_POSTURE' | 'STRESS_LEVEL' | 'LONG_SITTING' | 'FOCUS_CONSISTENCY' | 'WORK_LIFE_BALANCE';

export type BreakRhythm = 'FOCUS_25' | 'FOCUS_45' | 'FOCUS_60' | 'SMART' | 'CUSTOM';

export type ReminderStyle = 'SILENT' | 'BROWSER' | 'SOUND_AND_BROWSER' | 'FULLSCREEN_NUDGE';

// Shape the wizard edits locally. Mirrors UpsertOnboardingResponseInputDTO,
// but every field is optional until its step is answered, and the custom
// break numbers stay `undefined` (not `null`) while editing.
export interface OnboardingDraft {
  workMode?: WorkMode;
  workStartTime?: string;
  workEndTime?: string;
  workingDays: Weekday[];
  timezone?: string;
  workStyle?: WorkStyle;
  wellnessGoals: WellnessGoal[];
  breakRhythm?: BreakRhythm;
  customFocusMinutes?: number;
  customBreakMinutes?: number;
  reminderStyle?: ReminderStyle;
}

export const EMPTY_DRAFT: OnboardingDraft = {
  workingDays: [],
  wellnessGoals: [],
};

export const TOTAL_STEPS = 7;
