'use client';

import { DaySelector } from '@/components/onboarding/day-selector';
import { SuggestionBox } from '@/components/onboarding/suggestion-box';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/motion/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { schedulingSuggestion } from '@/features/onboarding/onboarding-copy';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';
import { Clock, Globe, Moon } from 'lucide-react';
import { useEffect, useMemo } from 'react';

function getTimezones(): string[] {
  try {
    return (Intl as unknown as { supportedValuesOf(key: 'timeZone'): string[] }).supportedValuesOf('timeZone');
  } catch {
    return [Intl.DateTimeFormat().resolvedOptions().timeZone];
  }
}

export function WorkingHoursStep() {
  const { draft, setField, stepErrors } = useOnboarding();
  const timezones = useMemo(() => getTimezones(), []);
  const suggestion = schedulingSuggestion(draft.workStartTime);

  useEffect(() => {
    if (!draft.timezone) {
      setField({ timezone: Intl.DateTimeFormat().resolvedOptions().timeZone });
    }
    // only fill the default once, when the step first mounts with no timezone yet
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="workStartTime" className="mb-1.5">
            Start time
          </Label>
          <div className="relative">
            <Clock className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
            <Input
              id="workStartTime"
              type="time"
              className="pl-11"
              value={draft.workStartTime ?? ''}
              onChange={(e) => setField({ workStartTime: e.target.value })}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="workEndTime" className="mb-1.5">
            End time
          </Label>
          <div className="relative">
            <Moon className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
            <Input
              id="workEndTime"
              type="time"
              className="pl-11"
              value={draft.workEndTime ?? ''}
              onChange={(e) => setField({ workEndTime: e.target.value })}
            />
          </div>
        </div>
      </div>
      {stepErrors.workEndTime ? <p className="text-destructive text-sm">{stepErrors.workEndTime}</p> : null}

      <div>
        <p className="text-foreground mb-1.5 text-sm font-semibold">Working days</p>
        <DaySelector value={draft.workingDays} onChange={(workingDays) => setField({ workingDays })} />
        <p className="text-muted-foreground mt-2 text-xs">Flowdlee defaults to a standard 5-day work week.</p>
        {stepErrors.workingDays ? <p className="text-destructive mt-2 text-sm">{stepErrors.workingDays}</p> : null}
      </div>

      <div>
        <p className="text-foreground mb-1.5 text-sm font-semibold">Timezone</p>
        <Select value={draft.timezone} onValueChange={(timezone) => setField({ timezone })}>
          <SelectTrigger className="w-full pl-11">
            <Globe className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
            <SelectValue placeholder="Choose a timezone" />
          </SelectTrigger>
          <SelectContent>
            {timezones.map((tz) => (
              <SelectItem key={tz} value={tz}>
                {tz}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {suggestion ? <SuggestionBox title="Smart scheduling" description={suggestion} /> : null}
    </div>
  );
}
