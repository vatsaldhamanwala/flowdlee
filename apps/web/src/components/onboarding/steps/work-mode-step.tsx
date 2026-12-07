'use client';

import { RadioCardGroup } from '@/components/onboarding/radio-card-group';
import { WORK_MODE_OPTIONS } from '@/features/onboarding/onboarding.constants';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';

export function WorkModeStep() {
  const { draft, setField, stepErrors } = useOnboarding();

  return (
    <div>
      <RadioCardGroup
        columns={2}
        ariaLabel="Work mode"
        value={draft.workMode}
        onValueChange={(workMode) => setField({ workMode })}
        options={WORK_MODE_OPTIONS}
      />
      {stepErrors.workMode ? <p className="text-destructive mt-3 text-sm">{stepErrors.workMode}</p> : null}
    </div>
  );
}
