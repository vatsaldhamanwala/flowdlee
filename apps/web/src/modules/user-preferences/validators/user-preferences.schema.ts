import { BreakRhythm, ReminderStyle, ThemePreference, Weekday, WorkMode } from '@/generated/prisma';
import { isValidTimeZone, TIME_HH_MM, unique } from '@/server/helpers/validation-rules';
import z from 'zod';

export const updateUserPreferenceSchema = z
  .strictObject({
    // Work rhythm
    workMode: z.enum(WorkMode).optional(),
    workStartTime: z.string().regex(TIME_HH_MM, 'Start time must look like 09:00.').optional(),
    workEndTime: z.string().regex(TIME_HH_MM, 'End time must look like 17:00.').optional(),
    workingDays: z.array(z.enum(Weekday)).min(1, 'Pick at least one working day.').transform(unique).optional(),
    timezone: z.string().trim().refine(isValidTimeZone, 'Please choose a valid timezone.').optional(),

    // Focus and breaks
    breakRhythm: z.enum(BreakRhythm).optional(),
    focusDurationMinutes: z.number().int().min(15).max(120).optional(),
    shortBreakDurationMinutes: z.number().int().min(5).max(30).optional(),
    longBreakDurationMinutes: z.number().int().min(10).max(60).optional(),
    longBreakAfterSessions: z.number().int().min(2).max(8).optional(),

    // Wellness reminders (null = switch off)
    eyeRestIntervalMinutes: z.number().int().min(15).max(60).nullable().optional(),
    stretchIntervalMinutes: z.number().int().min(30).max(180).nullable().optional(),

    // Notifications and appearance
    reminderStyle: z.enum(ReminderStyle).optional(),
    dailySummaryEnabled: z.boolean().optional(),
    theme: z.enum(ThemePreference).optional(),
  })

  // an empty body changes nothing, so it's a mistake
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Send at least one setting to update.',
  })

  // if both times are sent, they can't be equal (overnight is fine) -> 09:00 - 21:00 is fine
  .refine((data) => !(data.workStartTime && data.workEndTime && data.workStartTime === data.workEndTime), {
    message: 'Start and end time cannot be the same.',
    path: ['workEndTime'],
  })

  .superRefine((data, ctx) => {
    const isCustom = data.breakRhythm === BreakRhythm.CUSTOM;

    const hasNumbers = data.focusDurationMinutes !== undefined || data.shortBreakDurationMinutes !== undefined;

    // Custom needs both numbers
    if (isCustom) {
      if (data.focusDurationMinutes === undefined) {
        ctx.addIssue({ code: 'custom', message: 'Choose how long you want to focus.', path: ['focusDurationMinutes'] });
      }
      if (data.shortBreakDurationMinutes === undefined) {
        ctx.addIssue({ code: 'custom', message: 'Choose how long your break should be.', path: ['shortBreakDurationMinutes'] });
      }

      return; // Stop here since it already know it's CUSTOM
    }

    // If it's not CUSTOM, having any numbers is a contradiction
    if (data.breakRhythm && hasNumbers) {
      ctx.addIssue({
        code: 'custom',
        message: 'Pick a rhythm or set your own minutes, not both.',
        path: ['breakRhythm'],
      });
    }
  });

export type UpdateUserPreferenceInput = z.infer<typeof updateUserPreferenceSchema>;
