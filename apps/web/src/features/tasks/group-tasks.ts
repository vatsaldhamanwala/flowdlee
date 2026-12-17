import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

export interface TaskBuckets {
  now: TaskResponseDTO[];
  next: TaskResponseDTO[];
  later: TaskResponseDTO[];
  completed: TaskResponseDTO[];
}

// SKIPPED/CANCELLED tasks don't appear in any bucket -> treated as archived, no section for them yet
export function groupTasksByBucket(tasks: TaskResponseDTO[]): TaskBuckets {
  const sorted = [...tasks].sort((a, b) => a.sortOrder - b.sortOrder);
  const completed = sorted.filter((task) => task.status === 'COMPLETED');
  const now = sorted.filter((task) => task.status === 'ACTIVE');
  const pending = sorted.filter((task) => task.status === 'PENDING');

  return {
    now,
    next: pending.slice(0, 1),
    later: pending.slice(1),
    completed,
  };
}
