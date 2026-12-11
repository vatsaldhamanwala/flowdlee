import { Prisma } from '@/generated/prisma';
import { DAILY_PLAN, USER } from '@/constants/api-response-error-messages';
import { ApiError } from '@/server/helpers/api-error';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { CreateDailyPlanInputDTO, DailyPlanResponseDTO, UpdateDailyPlanInputDTO } from './dto/daily-plans.dto';
import { toDailyPlanResponseDTO } from './daily-plans.mapper';
import { DailyPlanRepository } from './daily-plans.repository';
import { UserPreferenceRepository } from '../user-preferences/user-preferences.repository';

// "today" in the user's timezone, as "YYYY-MM-DD" (en-CA formats dates in that shape)
function getTodayDateStringInTimeZone(timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());
}

// planDate is stored as @db.Date -> keep it a plain UTC midnight, no time-of-day
function toDateOnlyUTC(dateString: string): Date {
  return new Date(`${dateString}T00:00:00.000Z`);
}

export class DailyPlanService {
  constructor(
    private readonly dailyPlanRepository: DailyPlanRepository,
    private readonly userPreferenceRepository: UserPreferenceRepository,
  ) {}

  // "today" depends on the user's timezone -> no preferences means no onboarding yet
  private async resolveTodayDateString(userId: string): Promise<string> {
    const preferencesExist = await this.userPreferenceRepository.findUserById(userId);

    if (!preferencesExist) throw new ApiError(StatusCodes.NOT_FOUND, DAILY_PLAN.ONBOARDING_REQUIRED);

    return getTodayDateStringInTimeZone(preferencesExist.timezone);
  }

  // create a plan for a date (defaults to today) -> rejects duplicates and past dates
  async createPlan(userId: string, input: CreateDailyPlanInputDTO): Promise<DailyPlanResponseDTO> {
    const todayDateString = await this.resolveTodayDateString(userId);
    const planDateString = input.planDate ?? todayDateString;

    if (planDateString < todayDateString) {
      throw new ValidationError(DAILY_PLAN.PAST_DATE_NOT_ALLOWED, StatusCodes.BAD_REQUEST, [
        { field: 'planDate', message: DAILY_PLAN.PAST_DATE_NOT_ALLOWED },
      ]);
    }

    const planDate = toDateOnlyUTC(planDateString);

    const existingPlan = await this.dailyPlanRepository.findByUserIdAndDate(userId, planDate);
    if (existingPlan) throw new ApiError(StatusCodes.CONFLICT, DAILY_PLAN.ALREADY_EXISTS);

    try {
      const dailyPlan = await this.dailyPlanRepository.createForUser(userId, { planDate });

      return toDailyPlanResponseDTO(dailyPlan);
    } catch (error) {
      // lost the race with another request for the same date
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ApiError(StatusCodes.CONFLICT, DAILY_PLAN.ALREADY_EXISTS);
      }

      // the token was valid, but the account was deleted before we saved
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
        throw new ApiError(StatusCodes.UNAUTHORIZED, USER.UNAUTHORIZED);
      }

      throw error;
    }
  }

  // get today's plan, creating it on first request of the day
  async getOrCreateToday(userId: string): Promise<DailyPlanResponseDTO> {
    const todayDateString = await this.resolveTodayDateString(userId);
    const planDate = toDateOnlyUTC(todayDateString);

    const dailyPlan = await this.dailyPlanRepository.upsertForUserAndDate(userId, { planDate });

    return toDailyPlanResponseDTO(dailyPlan);
  }

  // get the plan for an arbitrary date -> does not auto-create, unlike "today"
  async getByDate(userId: string, planDateString: string): Promise<DailyPlanResponseDTO> {
    const planDate = toDateOnlyUTC(planDateString);

    const existingPlan = await this.dailyPlanRepository.findByUserIdAndDate(userId, planDate);
    if (!existingPlan) throw new ApiError(StatusCodes.NOT_FOUND, DAILY_PLAN.NOT_FOUND);

    return toDailyPlanResponseDTO(existingPlan);
  }

  // list the user's plans between two dates (inclusive) -> always scoped to userId, no ownership check needed
  async getPlansInRange(userId: string, fromString: string, toString: string): Promise<DailyPlanResponseDTO[]> {
    const from = toDateOnlyUTC(fromString);
    const to = toDateOnlyUTC(toString);

    const plans = await this.dailyPlanRepository.findManyByUserIdInRange(userId, from, to);

    return plans.map(toDailyPlanResponseDTO);
  }

  // update a plan's status -> ownership is checked here, not just by id
  async updatePlanById(userId: string, id: string, input: UpdateDailyPlanInputDTO): Promise<DailyPlanResponseDTO> {
    const existingPlan = await this.dailyPlanRepository.findById(id);

    // same 404 whether it's missing or someone else's -> never reveal it exists
    if (!existingPlan || existingPlan.userId !== userId) throw new ApiError(StatusCodes.NOT_FOUND, DAILY_PLAN.NOT_FOUND);

    if (input.status === undefined) return toDailyPlanResponseDTO(existingPlan);

    const updatedPlan = await this.dailyPlanRepository.updateStatusById(id, input.status);

    return toDailyPlanResponseDTO(updatedPlan);
  }
}
