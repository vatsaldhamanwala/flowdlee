import { apiFetch } from '@/lib/api/client';
import type { CreateTaskInputDTO, TaskResponseDTO, UpdateTaskInputDTO } from '@/modules/tasks/dto/tasks.dto';

export function createTask(input: CreateTaskInputDTO) {
  return apiFetch<TaskResponseDTO>('/tasks', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateTask(id: string, input: UpdateTaskInputDTO) {
  return apiFetch<TaskResponseDTO>(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function deleteTask(id: string) {
  return apiFetch<null>(`/tasks/${id}`, { method: 'DELETE' });
}

export function reorderTasks(taskIds: string[]) {
  return apiFetch<TaskResponseDTO[]>('/tasks/reorder', {
    method: 'PATCH',
    body: JSON.stringify({ taskIds }),
  });
}
