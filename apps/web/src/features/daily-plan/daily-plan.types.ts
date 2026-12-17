import type { DailyPlanResponseDTO } from '@/modules/daily-plans/dto/daily-plans.dto';
import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

// matches the shape GET /daily-plans/today and /date/:date return -> composed at the route layer
export type DailyPlanWithTasks = DailyPlanResponseDTO & { tasks: TaskResponseDTO[] };
