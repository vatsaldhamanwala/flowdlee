import type { Option } from '@/features/onboarding/onboarding.constants';
import { OptionCard } from './option-card';

interface RadioCardGroupProps<T extends string> {
  value?: T;
  onValueChange: (value: T) => void;
  options: Option<T>[];
  columns?: 1 | 2;
  ariaLabel: string;
}

export function RadioCardGroup<T extends string>({ value, onValueChange, options, columns = 1, ariaLabel }: RadioCardGroupProps<T>) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={columns === 2 ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'flex flex-col gap-3'}>
      {options.map((option) => (
        <OptionCard
          key={option.value}
          label={option.label}
          description={option.description}
          icon={option.icon}
          badge={option.badge}
          selected={value === option.value}
          onSelect={() => onValueChange(option.value)}
        />
      ))}
    </div>
  );
}
