'use client';

import { RadioCardGroup } from '@/components/onboarding/radio-card-group';
import { SuggestionBox } from '@/components/onboarding/suggestion-box';
import { REMINDER_STYLE_OPTIONS } from '@/features/onboarding/onboarding.constants';
import { reminderSuggestion } from '@/features/onboarding/onboarding-copy';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';

export function RemindersStep() {
  const { draft, setField, stepErrors } = useOnboarding();
  const suggestion = reminderSuggestion(draft.workStyle);

  return (
    <div className="space-y-6">
      <RadioCardGroup
        ariaLabel="Reminder style"
        value={draft.reminderStyle}
        onValueChange={(reminderStyle) => setField({ reminderStyle })}
        options={REMINDER_STYLE_OPTIONS}
      />
      {stepErrors.reminderStyle ? <p className="text-destructive text-sm">{stepErrors.reminderStyle}</p> : null}
      {suggestion ? <SuggestionBox description={suggestion} /> : null}
    </div>
  );
}
