import { DAILY_PLAN } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { dailyPlanService } from '@/modules/daily-plans';
import { taskService } from '@/modules/tasks';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// get today's plan (creating it on first request of the day) together with its tasks
export async function GET(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const dailyPlan = await dailyPlanService.getOrCreateToday(userId);
    const tasks = await taskService.listTasks(userId, { date: dailyPlan.planDate });

    return successResponse({ ...dailyPlan, tasks }, DAILY_PLAN.FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
