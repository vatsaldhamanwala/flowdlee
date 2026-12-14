import { TASK } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { reorderTasksSchema, taskService } from '@/modules/tasks';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// set a new display order -> array position of each id becomes its new sortOrder
export async function PATCH(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const input = await validateRequest(request, reorderTasksSchema);

    const tasks = await taskService.reorderTasks(userId, input.taskIds);

    return successResponse(tasks, TASK.REORDERED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
