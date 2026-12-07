'use client';

import { ChipToggleGroup } from '@/components/onboarding/chip-toggle-group';
import { SuggestionBox } from '@/components/onboarding/suggestion-box';
import { WELLNESS_GOAL_OPTIONS } from '@/features/onboarding/onboarding.constants';
import { wellnessSuggestion } from '@/features/onboarding/onboarding-copy';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';

export function WellnessGoalsStep() {
  const { draft, setField } = useOnboarding();
  const suggestion = wellnessSuggestion(draft.workStyle);

  return (
    <div className="space-y-6">
      <ChipToggleGroup
        ariaLabel="Wellness goals"
        value={draft.wellnessGoals}
        onValueChange={(wellnessGoals) => setField({ wellnessGoals })}
        options={WELLNESS_GOAL_OPTIONS}
      />
      {suggestion ? <SuggestionBox description={suggestion} /> : null}
    </div>
  );
}
