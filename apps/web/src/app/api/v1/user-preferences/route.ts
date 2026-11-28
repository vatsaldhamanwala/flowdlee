import { USER_PREFERENCES } from '@/constants/api-response-error-messages';
import { requireAuth } from '@/modules/auth/auth.guard';
import { preferenceService, updateUserPreferenceSchema } from '@/modules/user-preferences';
import { successResponse } from '@/server/helpers/api-response';
import { handleApiError } from '@/server/helpers/handle-api-error';
import { validateRequest } from '@/server/helpers/validate-request';
import { StatusCodes } from 'http-status-codes';
import { NextRequest } from 'next/server';

// get my preferences
export async function GET(request: NextRequest) {
  try {
    // check user incoming user is authenticated or not
    const { userId } = await requireAuth(request);

    const userPreferences = await preferenceService.getMyPreferences(userId);

    return successResponse(userPreferences, USER_PREFERENCES.FETCHED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}

// update preferences
export async function PATCH(request: NextRequest) {
  try {
    const { userId } = await requireAuth(request);

    const input = await validateRequest(request, updateUserPreferenceSchema);

    const userPreferences = await preferenceService.updateMyPreferences(userId, input);

    return successResponse(userPreferences, USER_PREFERENCES.UPDATED, StatusCodes.OK);
  } catch (error) {
    return handleApiError(error);
  }
}
