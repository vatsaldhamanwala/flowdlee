import { TaskPriority, TaskStatus } from '@/generated/prisma';

// what api response will send back
export interface TaskResponseDTO {
  id: string;
  dailyPlanId: string | null;
  title: string;
  description: string | null;
  priority: TaskPriority;
  category: string | null;
  estimatedMinutes: number | null;
  actualMinutes: number | null;
  dueTime: string | null;
  status: TaskStatus;
  sortOrder: number;
  useForAiPlanning: boolean;
  createdAt: string;
  updatedAt: string;
}

// what the client sends to create a task (dailyPlanId omitted = attach to today)
export interface CreateTaskInputDTO {
  title: string;
  description?: string;
  priority?: TaskPriority;
  category?: string;
  estimatedMinutes?: number;
  dueTime?: string;
  dailyPlanId?: string;
  useForAiPlanning?: boolean;
}

// what the repository needs to create a task row -> dailyPlanId and sortOrder are already resolved by the service
export interface CreateTaskDTO {
  dailyPlanId: string | null;
  sortOrder: number;
  title: string;
  description?: string;
  priority?: TaskPriority;
  category?: string;
  estimatedMinutes?: number;
  dueTime?: Date;
  useForAiPlanning?: boolean;
}

// what the client can send to edit a task
export interface UpdateTaskInputDTO {
  title?: string;
  description?: string | null;
  priority?: TaskPriority;
  category?: string | null;
  estimatedMinutes?: number;
  actualMinutes?: number;
  dueTime?: string | null;
  status?: TaskStatus;
  dailyPlanId?: string | null;
  useForAiPlanning?: boolean;
}

// what the repository needs to apply that edit -> dueTime converted to a Date
export interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
  priority?: TaskPriority;
  category?: string | null;
  estimatedMinutes?: number;
  actualMinutes?: number;
  dueTime?: Date | null;
  status?: TaskStatus;
  dailyPlanId?: string | null;
  useForAiPlanning?: boolean;
}

// what the client sends to filter the task list
export interface ListTasksInputDTO {
  date?: string;
  status?: TaskStatus;
}
