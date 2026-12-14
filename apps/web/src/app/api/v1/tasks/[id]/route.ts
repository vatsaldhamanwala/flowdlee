import { TASK } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { taskIdPathParamSchema, taskService, updateTaskSchema } from '@/modules/tasks';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

function parseTaskId(id: string) {
  const result = taskIdPathParamSchema.safeParse({ id });

  if (!result.success) {
    throw new ValidationError(TASK.INVALID_ID, StatusCodes.BAD_REQUEST, [{ field: 'id', message: TASK.INVALID_ID }]);
  }

  return result.data.id;
}

// fetch a single task
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await requireAuth(request);

    const id = parseTaskId((await params).id);

    const task = await taskService.getTaskById(userId, id);

    return successResponse(task, TASK.FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}

// edit a task -> status changes are blocked once it's completed/skipped/cancelled
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await requireAuth(request);

    const id = parseTaskId((await params).id);

    const input = await validateRequest(request, updateTaskSchema);

    const task = await taskService.updateTask(userId, id, input);

    return successResponse(task, TASK.UPDATED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}

// delete a task -> hard delete, any focus sessions pointing to it are detached, not removed
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await requireAuth(request);

    const id = parseTaskId((await params).id);

    await taskService.deleteTask(userId, id);

    return successResponse(null, TASK.DELETED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
