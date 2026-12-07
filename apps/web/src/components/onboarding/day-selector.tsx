import { WEEKDAY_OPTIONS } from '@/features/onboarding/onboarding.constants';
import type { Weekday } from '@/features/onboarding/onboarding.types';
import { cn } from '@/lib/utils';

export function DaySelector({ value, onChange }: { value: Weekday[]; onChange: (days: Weekday[]) => void }) {
  function toggle(day: Weekday) {
    onChange(value.includes(day) ? value.filter((d) => d !== day) : [...value, day]);
  }

  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Working days">
      {WEEKDAY_OPTIONS.map((day, index) => {
        const selected = value.includes(day.value);
        return (
          <button
            key={`${day.value}-${index}`}
            type="button"
            role="checkbox"
            aria-checked={selected}
            aria-label={day.value}
            onClick={() => toggle(day.value)}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors',
              selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:border-primary/40',
            )}
          >
            {day.label}
          </button>
        );
      })}
    </div>
  );
}
