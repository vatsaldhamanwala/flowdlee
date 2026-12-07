import { z } from 'zod';
import { BREAK_RHYTHM_OPTIONS, REMINDER_STYLE_OPTIONS, WEEKDAY_OPTIONS, WORK_MODE_OPTIONS, WORK_STYLE_OPTIONS } from './onboarding.constants';
import { CUSTOM_BREAK_MINUTES, CUSTOM_FOCUS_MINUTES } from './onboarding.constants';

const TIME_HH_MM = /^([01]\d|2[0-3]):[0-5]\d$/;

const workModeValues = WORK_MODE_OPTIONS.map((o) => o.value) as [string, ...string[]];
const weekdayValues = WEEKDAY_OPTIONS.map((o) => o.value) as [string, ...string[]];
const workStyleValues = WORK_STYLE_OPTIONS.map((o) => o.value) as [string, ...string[]];
const breakRhythmValues = BREAK_RHYTHM_OPTIONS.map((o) => o.value) as [string, ...string[]];
const reminderStyleValues = REMINDER_STYLE_OPTIONS.map((o) => o.value) as [string, ...string[]];

export const stepSchemas = {
  1: z.object({
    workMode: z.enum(workModeValues, { error: 'Please choose where you usually work.' }),
  }),

  2: z
    .object({
      workStartTime: z.string().regex(TIME_HH_MM, 'Start time must look like 09:00.'),
      workEndTime: z.string().regex(TIME_HH_MM, 'End time must look like 17:00.'),
      workingDays: z.array(z.enum(weekdayValues)).min(1, 'Pick at least one working day.'),
      timezone: z.string().trim().min(1, 'Please choose a timezone.'),
    })
    .refine((data) => data.workStartTime !== data.workEndTime, {
      message: 'Start and end time cannot be the same.',
      path: ['workEndTime'],
    }),

  3: z.object({
    workStyle: z.enum(workStyleValues, { error: 'Please choose your main type of work.' }),
  }),

  // wellness goals are optional, so an empty selection (or "Skip") is always valid
  4: z.object({
    wellnessGoals: z.array(z.string()),
  }),

  5: z
    .object({
      breakRhythm: z.enum(breakRhythmValues, { error: 'Please choose a break rhythm.' }),
      customFocusMinutes: z.number().int().min(CUSTOM_FOCUS_MINUTES.min).max(CUSTOM_FOCUS_MINUTES.max).optional(),
      customBreakMinutes: z.number().int().min(CUSTOM_BREAK_MINUTES.min).max(CUSTOM_BREAK_MINUTES.max).optional(),
    })
    .superRefine((data, ctx) => {
      if (data.breakRhythm !== 'CUSTOM') return;

      if (data.customFocusMinutes === undefined) {
        ctx.addIssue({ code: 'custom', message: 'Choose how long you want to focus.', path: ['customFocusMinutes'] });
      }
      if (data.customBreakMinutes === undefined) {
        ctx.addIssue({ code: 'custom', message: 'Choose how long your break should be.', path: ['customBreakMinutes'] });
      }
    }),

  6: z.object({
    reminderStyle: z.enum(reminderStyleValues, { error: 'Please choose how you want to be reminded.' }),
  }),
} as const;

export type StepNumber = keyof typeof stepSchemas;

export type StepFieldErrors = Record<string, string>;

// Validates the relevant slice of the draft for a step; returns field -> message on failure
export function validateStep(step: StepNumber, draft: unknown): StepFieldErrors | null {
  const schema = stepSchemas[step];
  const result = schema.safeParse(draft);

  if (result.success) return null;

  const errors: StepFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string' && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}
