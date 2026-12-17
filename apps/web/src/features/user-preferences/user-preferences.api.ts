import { apiFetch } from '@/lib/api/client';
import type { UserPreferenceResponseDTO } from '@/modules/user-preferences/dto/user-preferences.dto';

export function getMyPreferences() {
  return apiFetch<UserPreferenceResponseDTO | null>('/user-preferences');
}
