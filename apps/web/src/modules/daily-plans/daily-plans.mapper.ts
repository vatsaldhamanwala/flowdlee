import { DailyPlan } from '@/generated/prisma';
import { DailyPlanResponseDTO } from './dto/daily-plans.dto';

export function toDailyPlanResponseDTO(dailyPlan: DailyPlan): DailyPlanResponseDTO {
  return {
    id: dailyPlan.id,
    planDate: dailyPlan.planDate.toISOString().slice(0, 10),
    status: dailyPlan.status,
    totalPlannedMinutes: dailyPlan.totalPlannedMinutes,
    totalCompletedMinutes: dailyPlan.totalCompletedMinutes,
    createdAt: dailyPlan.createdAt.toISOString(),
    updatedAt: dailyPlan.updatedAt.toISOString(),
  };
}
