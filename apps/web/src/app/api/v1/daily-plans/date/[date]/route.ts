import { DAILY_PLAN } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { dailyPlanService, datePathParamSchema } from '@/modules/daily-plans';
import { taskService } from '@/modules/tasks';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// get the plan for a specific date together with its tasks -> does not auto-create, unlike /today
export async function GET(request: NextRequest, { params }: { params: Promise<{ date: string }> }) {
  try {
    const { userId } = await requireAuth(request);

    const result = datePathParamSchema.safeParse(await params);
    if (!result.success) {
      throw new ValidationError(DAILY_PLAN.INVALID_DATE, StatusCodes.BAD_REQUEST, [{ field: 'date', message: DAILY_PLAN.INVALID_DATE }]);
    }

    const [dailyPlan, tasks] = await Promise.all([
      dailyPlanService.getByDate(userId, result.data.date),
      taskService.listTasks(userId, { date: result.data.date }),
    ]);

    return successResponse({ ...dailyPlan, tasks }, DAILY_PLAN.FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
