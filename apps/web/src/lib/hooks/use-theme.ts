'use client';

import { apiFetch } from '@/lib/api/client';
import { UserPreferenceResponseDTO } from '@/modules/user-preferences';
import { useCallback, useEffect, useState } from 'react';

function applyThemeClass(isDark: boolean) {
  document.documentElement.classList.toggle('dark', isDark);
}

// drives the sidebar's dark-mode toggle -> backed by UserPreference.theme, not just a local flag
export function useTheme() {
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    apiFetch<UserPreferenceResponseDTO>('/user-preferences')
      .then((preferences) => {
        const dark = preferences.theme === 'DARK' || (preferences.theme === 'SYSTEM' && window.matchMedia('(prefers-color-scheme: dark)').matches);

        setIsDark(dark);
        applyThemeClass(dark);
      })
      .finally(() => setReady(true));
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((current) => {
      const next = !current;

      applyThemeClass(next);
      apiFetch('/user-preferences', {
        method: 'PATCH',
        body: JSON.stringify({ theme: next ? 'DARK' : 'LIGHT' }),
      }).catch(() => {
        // revert on failure -> don't leave the UI claiming a theme the server never saved
        setIsDark(current);
        applyThemeClass(current);
      });

      return next;
    });
  }, []);

  return { isDark, ready, toggleTheme };
}
