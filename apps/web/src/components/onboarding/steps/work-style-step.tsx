'use client';

import { RadioCardGroup } from '@/components/onboarding/radio-card-group';
import { WORK_STYLE_OPTIONS } from '@/features/onboarding/onboarding.constants';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';

export function WorkStyleStep() {
  const { draft, setField, stepErrors } = useOnboarding();

  return (
    <div>
      <RadioCardGroup
        ariaLabel="Work style"
        value={draft.workStyle}
        onValueChange={(workStyle) => setField({ workStyle })}
        options={WORK_STYLE_OPTIONS}
      />
      {stepErrors.workStyle ? <p className="text-destructive mt-3 text-sm">{stepErrors.workStyle}</p> : null}
    </div>
  );
}
