import { TASK } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { createTaskSchema, listTasksQuerySchema, taskService } from '@/modules/tasks';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// list tasks, optionally filtered by date (resolved via DailyPlan) and/or status
export async function GET(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const result = listTasksQuerySchema.safeParse({
      date: request.nextUrl.searchParams.get('date') ?? undefined,
      status: request.nextUrl.searchParams.get('status') ?? undefined,
    });

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message }));

      throw new ValidationError(details[0]?.message ?? TASK.INVALID_DATE, StatusCodes.BAD_REQUEST, details);
    }

    const tasks = await taskService.listTasks(userId, result.data);

    return successResponse(tasks, TASK.LIST_FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}

// create a task (dailyPlanId omitted = attach to today, auto-creating it if needed)
export async function POST(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const input = await validateRequest(request, createTaskSchema);

    const task = await taskService.createTask(userId, input);

    return successResponse(task, TASK.CREATED, StatusCodes.CREATED);
  } catch (error) {
    return handleApiError(error);
  }
}
