import { USER_PREFERENCES } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { preferenceService } from '@/modules/user-preferences';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// set back to recommended
export async function POST(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const resetPreferences = await preferenceService.resetMyPreferences(userId);

    return successResponse(resetPreferences, USER_PREFERENCES.RESET, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
