import { DAILY_PLAN } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { createDailyPlanSchema, dailyPlanService, getDailyPlansRangeSchema } from '@/modules/daily-plans';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// list plans between two dates (inclusive) -> e.g. /daily-plans?from=2026-01-01&to=2026-01-31
export async function GET(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const result = getDailyPlansRangeSchema.safeParse({
      from: request.nextUrl.searchParams.get('from'),
      to: request.nextUrl.searchParams.get('to'),
    });

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message }));

      throw new ValidationError(details[0]?.message ?? DAILY_PLAN.INVALID_DATE, StatusCodes.BAD_REQUEST, details);
    }

    const dailyPlans = await dailyPlanService.getPlansInRange(userId, result.data.from, result.data.to);

    return successResponse(dailyPlans, DAILY_PLAN.LIST_FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}

// create a daily plan (defaults to today if no planDate is sent)
export async function POST(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const input = await validateRequest(request, createDailyPlanSchema);

    const dailyPlan = await dailyPlanService.createPlan(userId, input);

    return successResponse(dailyPlan, DAILY_PLAN.CREATED, StatusCodes.CREATED);
  } catch (error) {
    return handleApiError(error);
  }
}
