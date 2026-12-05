import type { Option } from '@/features/onboarding/onboarding.constants';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ChipToggleGroupProps<T extends string> {
  value: T[];
  onValueChange: (value: T[]) => void;
  options: Option<T>[];
  ariaLabel: string;
}

export function ChipToggleGroup<T extends string>({ value, onValueChange, options, ariaLabel }: ChipToggleGroupProps<T>) {
  function toggle(item: T) {
    onValueChange(value.includes(item) ? value.filter((v) => v !== item) : [...value, item]);
  }

  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const selected = value.includes(option.value);
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            role="checkbox"
            aria-checked={selected}
            onClick={() => toggle(option.value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors',
              selected ? 'border-primary bg-primary-tint text-primary' : 'border-border bg-card text-foreground hover:border-primary/40',
            )}
          >
            <Icon className="h-4 w-4" />
            {option.label}
            {selected ? <Check className="h-3.5 w-3.5" /> : null}
          </button>
        );
      })}
    </div>
  );
}
