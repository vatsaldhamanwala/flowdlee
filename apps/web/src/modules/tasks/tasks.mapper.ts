import { Task } from '@/generated/prisma';
import { TaskResponseDTO } from './dto/tasks.dto';

export function toTaskResponseDTO(task: Task): TaskResponseDTO {
  return {
    id: task.id,
    dailyPlanId: task.dailyPlanId,
    title: task.title,
    description: task.description,
    priority: task.priority,
    category: task.category,
    estimatedMinutes: task.estimatedMinutes,
    actualMinutes: task.actualMinutes,
    dueTime: task.dueTime ? task.dueTime.toISOString() : null,
    status: task.status,
    sortOrder: task.sortOrder,
    useForAiPlanning: task.useForAiPlanning,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}
