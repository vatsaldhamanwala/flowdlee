import { DailyPlanStatus } from '@/generated/prisma';
import { DbClient } from '@/server/db/prisma';
import { CreateDailyPlanDTO } from './dto/daily-plans.dto';

export class DailyPlanRepository {
  constructor(private readonly prisma: DbClient) {}

  // find a plan by its own id -> caller must still check ownership
  async findById(id: string) {
    return this.prisma.dailyPlan.findUnique({ where: { id } });
  }

  // find the user's plan for a specific date -> null if none exists yet
  async findByUserIdAndDate(userId: string, planDate: Date) {
    return this.prisma.dailyPlan.findUnique({ where: { userId_planDate: { userId, planDate } } });
  }

  // create a new plan row for a user + date
  async createForUser(userId: string, data: CreateDailyPlanDTO) {
    return this.prisma.dailyPlan.create({ data: { userId, ...data } });
  }

  // create if missing, otherwise return the existing row -> race-safe "get or create"
  async upsertForUserAndDate(userId: string, data: CreateDailyPlanDTO) {
    return this.prisma.dailyPlan.upsert({
      where: { userId_planDate: { userId, planDate: data.planDate } },
      create: { userId, ...data },
      update: {},
    });
  }

  // update a plan's status by id
  async updateStatusById(id: string, status: DailyPlanStatus) {
    return this.prisma.dailyPlan.update({ where: { id }, data: { status } });
  }

  // find the user's plans between two dates (inclusive), oldest first
  async findManyByUserIdInRange(userId: string, from: Date, to: Date) {
    return this.prisma.dailyPlan.findMany({
      where: { userId, planDate: { gte: from, lte: to } },
      orderBy: { planDate: 'asc' },
    });
  }

  // overwrite the planned/completed minute totals -> called by the tasks module whenever its tasks change
  async updateTotalsById(id: string, totals: { totalPlannedMinutes: number; totalCompletedMinutes: number }) {
    return this.prisma.dailyPlan.update({ where: { id }, data: totals });
  }
}
