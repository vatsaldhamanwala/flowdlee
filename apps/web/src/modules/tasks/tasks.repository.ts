import { TaskStatus } from '@/generated/prisma';
import { DbClient } from '@/server/db/prisma';
import { CreateTaskDTO, UpdateTaskDTO } from './dto/tasks.dto';

export class TaskRepository {
  constructor(private readonly prisma: DbClient) {}

  // find a task by its own id -> caller must still check ownership
  async findById(id: string) {
    return this.prisma.task.findUnique({ where: { id } });
  }

  // find the user's tasks, optionally narrowed to one plan and/or one status
  async findManyByUserId(userId: string, filters: { dailyPlanId?: string; status?: TaskStatus } = {}) {
    return this.prisma.task.findMany({
      where: {
        userId,
        ...(filters.dailyPlanId !== undefined ? { dailyPlanId: filters.dailyPlanId } : {}),
        ...(filters.status ? { status: filters.status } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
  }

  // find a specific set of tasks, scoped to the user -> used to verify ownership before a reorder
  async findManyByIds(userId: string, ids: string[]) {
    return this.prisma.task.findMany({ where: { userId, id: { in: ids } } });
  }

  // create a new task row for a user
  async createForUser(userId: string, data: CreateTaskDTO) {
    return this.prisma.task.create({ data: { userId, ...data } });
  }

  // update a task by id
  async updateById(id: string, data: UpdateTaskDTO) {
    return this.prisma.task.update({ where: { id }, data });
  }

  // delete a task by id -> any focus sessions pointing to it are detached, not deleted (onDelete: SetNull)
  async deleteById(id: string) {
    return this.prisma.task.delete({ where: { id } });
  }

  // next sortOrder for a new task -> scoped per plan (or the unassigned bucket when dailyPlanId is null)
  async getNextSortOrder(userId: string, dailyPlanId: string | null) {
    const result = await this.prisma.task.aggregate({
      where: { userId, dailyPlanId },
      _max: { sortOrder: true },
    });

    return (result._max.sortOrder ?? -1) + 1;
  }

  // sum of estimatedMinutes across every task on a plan -> feeds DailyPlan.totalPlannedMinutes
  async sumEstimatedMinutesByDailyPlanId(dailyPlanId: string) {
    const result = await this.prisma.task.aggregate({
      where: { dailyPlanId },
      _sum: { estimatedMinutes: true },
    });

    return result._sum.estimatedMinutes ?? 0;
  }

  // sum of actualMinutes across completed tasks on a plan -> feeds DailyPlan.totalCompletedMinutes
  async sumActualMinutesForCompletedByDailyPlanId(dailyPlanId: string) {
    const result = await this.prisma.task.aggregate({
      where: { dailyPlanId, status: TaskStatus.COMPLETED },
      _sum: { actualMinutes: true },
    });

    return result._sum.actualMinutes ?? 0;
  }

  // apply the new sortOrder to a batch of tasks -> caller wraps this in a transaction
  async updateSortOrders(items: { id: string; sortOrder: number }[]) {
    return Promise.all(items.map((item) => this.prisma.task.update({ where: { id: item.id }, data: { sortOrder: item.sortOrder } })));
  }
}
