import { DAILY_PLAN } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { dailyPlanService, idPathParamSchema, updateDailyPlanSchema } from '@/modules/daily-plans';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// update a plan's status -> ownership is enforced in the service, not here
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await requireAuth(request);

    const result = idPathParamSchema.safeParse(await params);
    if (!result.success) {
      throw new ValidationError(DAILY_PLAN.INVALID_ID, StatusCodes.BAD_REQUEST, [{ field: 'id', message: DAILY_PLAN.INVALID_ID }]);
    }

    const input = await validateRequest(request, updateDailyPlanSchema);

    const dailyPlan = await dailyPlanService.updatePlanById(userId, result.data.id, input);

    return successResponse(dailyPlan, DAILY_PLAN.UPDATED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
