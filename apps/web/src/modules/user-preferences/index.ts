import { prisma } from '@/server/db/prisma';
import { UserPreferenceRepository } from './user-preferences.repository';
import { UserPreferenceService } from './user-preferences.service';
import { OnboardingResponsesRepository } from '../onboarding-responses/onboarding-responses.repository';

const preferenceRepository = new UserPreferenceRepository(prisma);
const onboardingResponsesRepository = new OnboardingResponsesRepository(prisma);

const preferenceService = new UserPreferenceService(preferenceRepository, onboardingResponsesRepository);

export { preferenceService };

export * from './dto/user-preferences.dto';
export * from './user-preferences.recommendation';
export * from './user-preferences.repository';
export * from './validators/user-preferences.schema';
