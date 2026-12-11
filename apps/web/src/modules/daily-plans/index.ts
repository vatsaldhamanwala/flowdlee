import { prisma } from '@/server/db/prisma';
import { DailyPlanRepository } from './daily-plans.repository';
import { DailyPlanService } from './daily-plans.service';
import { UserPreferenceRepository } from '../user-preferences/user-preferences.repository';

const dailyPlanRepository = new DailyPlanRepository(prisma);
const userPreferenceRepository = new UserPreferenceRepository(prisma);

const dailyPlanService = new DailyPlanService(dailyPlanRepository, userPreferenceRepository);

export { dailyPlanService };

export * from './dto/daily-plans.dto';
export * from './daily-plans.repository';
export * from './validators/daily-plans.schema';
