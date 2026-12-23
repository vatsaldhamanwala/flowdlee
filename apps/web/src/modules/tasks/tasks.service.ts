import { Prisma, PrismaClient, TaskStatus } from '@/generated/prisma';
import { TASK, USER } from '@/constants/api-response-error-messages';
import { ApiError } from '@/server/helpers/api-error';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { CreateTaskInputDTO, ListTasksInputDTO, TaskResponseDTO, UpdateTaskInputDTO } from './dto/tasks.dto';
import { toTaskResponseDTO } from './tasks.mapper';
import { TaskRepository } from './tasks.repository';
import { DailyPlanRepository } from '../daily-plans/daily-plans.repository';
import { DailyPlanService } from '../daily-plans/daily-plans.service';

// once a task reaches one of these, its status can no longer change
const TERMINAL_STATUSES: TaskStatus[] = [TaskStatus.COMPLETED, TaskStatus.SKIPPED, TaskStatus.CANCELLED];

// planDate is stored as @db.Date -> keep it a plain UTC midnight, no time-of-day
function toDateOnlyUTC(dateString: string): Date {
  return new Date(`${dateString}T00:00:00.000Z`);
}

export class TaskService {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly dailyPlanRepository: DailyPlanRepository,
    private readonly dailyPlanService: DailyPlanService,
    private readonly prisma: PrismaClient,
  ) {}

  // dailyPlanId given -> verify it's theirs. omitted -> attach to today (auto-creating it if needed)
  private async resolveDailyPlanId(userId: string, dailyPlanId: string | undefined): Promise<string | null> {
    if (dailyPlanId === undefined) {
      const todayPlan = await this.dailyPlanService.getOrCreateToday(userId);
      return todayPlan.id;
    }

    const plan = await this.dailyPlanRepository.findById(dailyPlanId);
    if (!plan || plan.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, TASK.DAILY_PLAN_NOT_FOUND);

    return plan.id;
  }

  // keep a plan's totals in sync with the tasks on it -> no-op for unassigned tasks
  private async recomputeTotals(dailyPlanId: string | null): Promise<void> {
    if (!dailyPlanId) return;

    const [totalPlannedMinutes, totalCompletedMinutes] = await Promise.all([
      this.taskRepository.sumEstimatedMinutesByDailyPlanId(dailyPlanId),
      this.taskRepository.sumActualMinutesForCompletedByDailyPlanId(dailyPlanId),
    ]);

    await this.dailyPlanRepository.updateTotalsById(dailyPlanId, { totalPlannedMinutes, totalCompletedMinutes });
  }

  async createTask(userId: string, input: CreateTaskInputDTO): Promise<TaskResponseDTO> {
    const dailyPlanId = await this.resolveDailyPlanId(userId, input.dailyPlanId);
    const sortOrder = await this.taskRepository.getNextSortOrder(userId, dailyPlanId);

    try {
      const task = await this.taskRepository.createForUser(userId, {
        dailyPlanId,
        sortOrder,
        title: input.title,
        description: input.description,
        priority: input.priority,
        category: input.category,
        estimatedMinutes: input.estimatedMinutes,
        dueTime: input.dueTime ? new Date(input.dueTime) : undefined,
        useForAiPlanning: input.useForAiPlanning,
      });

      await this.recomputeTotals(dailyPlanId);

      return toTaskResponseDTO(task);
    } catch (error) {
      // the token was valid, but the account was deleted before we saved
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
        throw new ApiError(StatusCodes.UNAUTHORIZED, USER.UNAUTHORIZED);
      }

      throw error;
    }
  }

  async getTaskById(userId: string, id: string): Promise<TaskResponseDTO> {
    const task = await this.taskRepository.findById(id);

    if (!task || task.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, TASK.NOT_FOUND);

    return toTaskResponseDTO(task);
  }

  // date given -> resolve to that plan's tasks (empty list if no plan exists for that date yet)
  async listTasks(userId: string, filters: ListTasksInputDTO): Promise<TaskResponseDTO[]> {
    let dailyPlanId: string | undefined;

    if (filters.date) {
      const plan = await this.dailyPlanRepository.findByUserIdAndDate(userId, toDateOnlyUTC(filters.date));
      if (!plan) return [];

      dailyPlanId = plan.id;
    }

    const tasks = await this.taskRepository.findManyByUserId(userId, { dailyPlanId, status: filters.status });

    return tasks.map(toTaskResponseDTO);
  }

  async updateTask(userId: string, id: string, input: UpdateTaskInputDTO): Promise<TaskResponseDTO> {
    const existingTask = await this.taskRepository.findById(id);

    // same 404 whether it's missing or someone else's -> never reveal it exists
    if (!existingTask || existingTask.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, TASK.NOT_FOUND);

    // only an actual status change is blocked -> editing other fields on a finished task is still fine
    if (input.status !== undefined && input.status !== existingTask.status && TERMINAL_STATUSES.includes(existingTask.status)) {
      throw new ValidationError(TASK.TERMINAL_STATUS_LOCKED, StatusCodes.BAD_REQUEST, [{ field: 'status', message: TASK.TERMINAL_STATUS_LOCKED }]);
    }

    let nextDailyPlanId = existingTask.dailyPlanId;
    if (input.dailyPlanId !== undefined) {
      if (input.dailyPlanId === null) {
        nextDailyPlanId = null;
      } else {
        const plan = await this.dailyPlanRepository.findById(input.dailyPlanId);
        if (!plan || plan.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, TASK.DAILY_PLAN_NOT_FOUND);

        nextDailyPlanId = plan.id;
      }
    }

    const updatedTask = await this.taskRepository.updateById(id, {
      title: input.title,
      description: input.description,
      priority: input.priority,
      category: input.category,
      estimatedMinutes: input.estimatedMinutes,
      actualMinutes: input.actualMinutes,
      dueTime: input.dueTime === undefined ? undefined : input.dueTime === null ? null : new Date(input.dueTime),
      status: input.status,
      dailyPlanId: input.dailyPlanId !== undefined ? nextDailyPlanId : undefined,
      useForAiPlanning: input.useForAiPlanning,
    });

    // recompute whichever plan(s) were actually touched by this change
    const affectedPlanIds = new Set([existingTask.dailyPlanId, nextDailyPlanId].filter((planId): planId is string => planId !== null));
    await Promise.all([...affectedPlanIds].map((planId) => this.recomputeTotals(planId)));

    return toTaskResponseDTO(updatedTask);
  }

  async deleteTask(userId: string, id: string): Promise<void> {
    const existingTask = await this.taskRepository.findById(id);

    if (!existingTask || existingTask.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, TASK.NOT_FOUND);

    // FocusSession.taskId just gets detached (onDelete: SetNull), nothing else references a task
    await this.taskRepository.deleteById(id);

    await this.recomputeTotals(existingTask.dailyPlanId);
  }

  // apply a new order to a batch of tasks the user owns -> array position becomes the new sortOrder
  async reorderTasks(userId: string, taskIds: string[]): Promise<TaskResponseDTO[]> {
    const ownedTasks = await this.taskRepository.findManyByIds(userId, taskIds);

    if (ownedTasks.length !== taskIds.length) {
      throw new ValidationError(TASK.SOME_TASKS_NOT_FOUND, StatusCodes.BAD_REQUEST, [{ field: 'taskIds', message: TASK.SOME_TASKS_NOT_FOUND }]);
    }

    const reorderedTasks = await this.prisma.$transaction(async (tx) => {
      const taskRepository = new TaskRepository(tx);

      await taskRepository.updateSortOrders(taskIds.map((taskId, index) => ({ id: taskId, sortOrder: index })));

      return taskRepository.findManyByIds(userId, taskIds);
    });

    const taskById = new Map(reorderedTasks.map((task) => [task.id, task]));

    return taskIds.map((taskId) => toTaskResponseDTO(taskById.get(taskId)!));
  }
}
