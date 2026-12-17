'use client';

import { useEffect, useState } from 'react';
import { getMyPreferences } from './user-preferences.api';

// "09:00" -> "9:00 AM", "17:30" -> "5:30 PM"
function formatHHMM(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;

  return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
}

// the user's working window from onboarding/settings, ready to display -> null until loaded
export function useWorkHours() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    getMyPreferences()
      .then((preferences) => {
        if (preferences) setLabel(`${formatHHMM(preferences.workStartTime)} to ${formatHHMM(preferences.workEndTime)}`);
      })
      .catch(() => setLabel(null));
  }, []);

  return label;
}
