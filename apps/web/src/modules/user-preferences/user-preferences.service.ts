import { BreakRhythm, Prisma, UserPreferenceSource } from '@/generated/prisma';
import { UpdateUserPreferenceInputDTO, UpsertUserPreferenceInputDTO, UserPreferenceResponseDTO } from './dto/user-preferences.dto';
import { toUserPreferenceResponseDTO } from './user-preferences.mapper';
import { UserPreferenceRepository } from './user-preferences.repository';
import { PRESET_RHYTHMS, SMART_RHYTHM_BY_WORK_STYLE, recommendPreferences } from './user-preferences.recommendation';
import { OnboardingResponsesRepository } from '../onboarding-responses/onboarding-responses.repository';
import { ApiError } from '@/server/helpers/api-error';
import { ValidationError } from '@/server/helpers/validation-error';
import { StatusCodes } from 'http-status-codes';
import { USER, USER_PREFERENCES } from '@/constants/api-response-error-messages';

export class UserPreferenceService {
  constructor(
    private readonly userPreferenceRepository: UserPreferenceRepository,
    private readonly onboardingResponsesRepository: OnboardingResponsesRepository,
  ) {}

  // get my user preference -> null if not onboarded yet
  async getMyPreferences(userId: string): Promise<UserPreferenceResponseDTO | null> {
    const myPreferenceExist = await this.userPreferenceRepository.findUserById(userId);

    return myPreferenceExist ? toUserPreferenceResponseDTO(myPreferenceExist) : null;
  }

  // save user preference recommended by user
  async saveRecommendedPreferences(userId: string, data: Omit<UpsertUserPreferenceInputDTO, 'source'>): Promise<UserPreferenceResponseDTO> {
    try {
      const isPreferencesSaved = await this.userPreferenceRepository.upsertByUserId(userId, {
        ...data,
        source: UserPreferenceSource.RECOMMENDED,
      });

      return toUserPreferenceResponseDTO(isPreferencesSaved);
    } catch (error) {
      // token was valid but the account was deleted before we saved
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
        throw new ApiError(StatusCodes.UNAUTHORIZED, USER.UNAUTHORIZED);
      }

      throw error;
    }
  }

  // update user preference
  async updateMyPreferences(userId: string, data: UpdateUserPreferenceInputDTO): Promise<UserPreferenceResponseDTO> {
    // 1. we need the current settings to check the rules below
    const currentPreferenceExist = await this.userPreferenceRepository.findUserById(userId);

    if (!currentPreferenceExist) throw new ApiError(StatusCodes.NOT_FOUND, USER_PREFERENCES.NOT_FOUND);

    // 2. if only one time was sent, compare it with the saved one
    const workStartTime = data.workStartTime ?? currentPreferenceExist.workStartTime;

    const workEndTime = data.workEndTime ?? currentPreferenceExist.workEndTime;
    if (workStartTime === workEndTime) {
      const message = 'Start and end time cannot be the same.';
      throw new ValidationError(message, StatusCodes.BAD_REQUEST, [{ field: 'workEndTime', message }]);
    }

    // 3. keep rhythm and numbers in sync
    const updatedPreferences = { ...data };

    if (
      updatedPreferences.breakRhythm === BreakRhythm.FOCUS_25 ||
      updatedPreferences.breakRhythm === BreakRhythm.FOCUS_45 ||
      updatedPreferences.breakRhythm === BreakRhythm.FOCUS_60
    ) {
      // a preset: use its fixed pair
      Object.assign(updatedPreferences, PRESET_RHYTHMS[updatedPreferences.breakRhythm]);
    } else if (updatedPreferences.breakRhythm === BreakRhythm.SMART) {
      // Smart: use the pair for their work style from onboarding
      const onboardingResponseExist = await this.onboardingResponsesRepository.findByUserId(userId);

      if (!onboardingResponseExist) throw new ApiError(StatusCodes.NOT_FOUND, USER_PREFERENCES.NOT_FOUND);

      Object.assign(updatedPreferences, SMART_RHYTHM_BY_WORK_STYLE[onboardingResponseExist.workStyle]);
    } else if (
      updatedPreferences.breakRhythm === undefined &&
      (updatedPreferences.focusDurationMinutes !== undefined || updatedPreferences.shortBreakDurationMinutes !== undefined)
    ) {
      // own numbers without a rhythm: it's Custom now
      updatedPreferences.breakRhythm = BreakRhythm.CUSTOM;
    }

    // 4. anything except theme counts as "the user customized their rhythm"
    const onlyTheme = Object.keys(data).every((key) => key === 'theme');

    try {
      const savedPreferences = await this.userPreferenceRepository.updateByUserId(userId, {
        ...updatedPreferences,
        ...(onlyTheme ? {} : { source: UserPreferenceSource.USER }),
      });

      return toUserPreferenceResponseDTO(savedPreferences);
    } catch (error) {
      // the row disappeared between step 1 and now
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new ApiError(StatusCodes.NOT_FOUND, USER_PREFERENCES.NOT_FOUND);
      }

      throw error;
    }
  }

  // reset preferences back to what the rules recommend from onboarding answers
  async resetMyPreferences(userId: string): Promise<UserPreferenceResponseDTO> {
    // read both at the same time (they don't depend on each other)
    const [onboardingResponseExist, currentPreferenceExist] = await Promise.all([
      this.onboardingResponsesRepository.findByUserId(userId),
      this.userPreferenceRepository.findUserById(userId),
    ]);

    // no answers = nothing to reset to
    if (!onboardingResponseExist) throw new ApiError(StatusCodes.NOT_FOUND, USER_PREFERENCES.NOT_FOUND);

    const recommendedPreferences = recommendPreferences(onboardingResponseExist);

    const savedPreferences = await this.userPreferenceRepository.upsertByUserId(userId, {
      ...recommendedPreferences,
      theme: currentPreferenceExist?.theme ?? recommendedPreferences.theme, // keep their light/dark choice
      source: UserPreferenceSource.RECOMMENDED,
    });

    return toUserPreferenceResponseDTO(savedPreferences);
  }
}
