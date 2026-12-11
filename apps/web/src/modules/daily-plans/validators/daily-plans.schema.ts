import { DailyPlanStatus } from '@/generated/prisma';
import { DAILY_PLAN } from '@/constants/api-response-error-messages';
import { DATE_YYYY_MM_DD, isValidCalendarDate } from '@/server/helpers/validation-rules';
import { z } from 'zod';

// shared "YYYY-MM-DD" check -> used for both the request body and the :date route param
// the string(...) message also covers missing/null values, not just the wrong shape
const dateString = z
  .string(DAILY_PLAN.INVALID_DATE)
  .regex(DATE_YYYY_MM_DD, DAILY_PLAN.INVALID_DATE)
  .refine(isValidCalendarDate, DAILY_PLAN.INVALID_DATE);

export const createDailyPlanSchema = z.strictObject({
  // missing = today, in the user's timezone
  planDate: dateString.optional(),
});

export const datePathParamSchema = z.object({
  date: dateString,
});

export const idPathParamSchema = z.object({
  id: z.uuid(DAILY_PLAN.INVALID_ID),
});

const MAX_RANGE_DAYS = 90;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const getDailyPlansRangeSchema = z
  .object({
    from: dateString,
    to: dateString,
  })
  .refine((data) => data.from <= data.to, {
    message: DAILY_PLAN.INVALID_RANGE,
    path: ['to'],
  })
  .refine(
    (data) => {
      const rangeDays = (Date.parse(data.to) - Date.parse(data.from)) / MS_PER_DAY;
      return rangeDays <= MAX_RANGE_DAYS;
    },
    {
      message: DAILY_PLAN.RANGE_TOO_LARGE,
      path: ['to'],
    },
  );

export const updateDailyPlanSchema = z
  .strictObject({
    status: z.enum(DailyPlanStatus).optional(),
  })
  // an empty body changes nothing, so it's a mistake
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Send at least one setting to update.',
  });

export type CreateDailyPlanInput = z.infer<typeof createDailyPlanSchema>;
export type UpdateDailyPlanInput = z.infer<typeof updateDailyPlanSchema>;
export type GetDailyPlansRangeInput = z.infer<typeof getDailyPlansRangeSchema>;
