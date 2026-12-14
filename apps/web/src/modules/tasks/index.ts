import { prisma } from '@/server/db/prisma';
import { TaskRepository } from './tasks.repository';
import { TaskService } from './tasks.service';
import { DailyPlanRepository } from '../daily-plans/daily-plans.repository';
import { dailyPlanService } from '../daily-plans';

const taskRepository = new TaskRepository(prisma);
const dailyPlanRepository = new DailyPlanRepository(prisma);

const taskService = new TaskService(taskRepository, dailyPlanRepository, dailyPlanService, prisma);

export { taskService };

export * from './dto/tasks.dto';
export * from './validators/tasks.schema';
