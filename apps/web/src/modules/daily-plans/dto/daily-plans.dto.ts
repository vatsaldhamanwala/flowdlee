import { DailyPlanStatus } from '@/generated/prisma';

// what api response will send back
export interface DailyPlanResponseDTO {
  id: string;
  planDate: string;
  status: DailyPlanStatus;
  totalPlannedMinutes: number;
  totalCompletedMinutes: number;
  createdAt: string;
  updatedAt: string;
}

// create a plan for a date (defaults to "today" in the user's timezone if omitted)
export interface CreateDailyPlanInputDTO {
  planDate?: string;
}

// what the repository needs to create a plan row
export interface CreateDailyPlanDTO {
  planDate: Date;
}

// only status is user-editable -> totals are derived from tasks/focus sessions
export interface UpdateDailyPlanInputDTO {
  status?: DailyPlanStatus;
}
