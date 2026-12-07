'use client';

import { AdaptiveStepper, AdaptiveStepperDecrement, AdaptiveStepperIncrement, AdaptiveStepperValue } from '@/components/motion/adaptive-stepper';
import { Collapsible, CollapsibleContent } from '@/components/motion/collapsible';
import { CUSTOM_BREAK_MINUTES, CUSTOM_FOCUS_MINUTES, BREAK_RHYTHM_OPTIONS } from '@/features/onboarding/onboarding.constants';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';
import { RadioCardGroup } from '@/components/onboarding/radio-card-group';
import type { BreakRhythm } from '@/features/onboarding/onboarding.types';

export function BreakRhythmStep() {
  const { draft, setField, stepErrors } = useOnboarding();
  const isCustom = draft.breakRhythm === 'CUSTOM';

  function handleBreakRhythmChange(breakRhythm: BreakRhythm) {
    if (breakRhythm === 'CUSTOM') {
      // commit sensible defaults right away so the visible stepper values match the draft
      setField({
        breakRhythm,
        customFocusMinutes: draft.customFocusMinutes ?? CUSTOM_FOCUS_MINUTES.default,
        customBreakMinutes: draft.customBreakMinutes ?? CUSTOM_BREAK_MINUTES.default,
      });
      return;
    }
    setField({ breakRhythm });
  }

  return (
    <div>
      <RadioCardGroup ariaLabel="Break rhythm" value={draft.breakRhythm} onValueChange={handleBreakRhythmChange} options={BREAK_RHYTHM_OPTIONS} />
      {stepErrors.breakRhythm ? <p className="text-destructive mt-3 text-sm">{stepErrors.breakRhythm}</p> : null}

      <Collapsible open={isCustom}>
        <CollapsibleContent contentClassName="pt-5">
          <div className="border-border bg-surface-cream flex flex-wrap items-start gap-8 rounded-xl border p-4">
            <div>
              <p className="text-foreground text-sm font-semibold">Focus minutes</p>
              <AdaptiveStepper
                className="mt-2"
                value={draft.customFocusMinutes ?? CUSTOM_FOCUS_MINUTES.default}
                onValueChange={(customFocusMinutes) => setField({ customFocusMinutes })}
                min={CUSTOM_FOCUS_MINUTES.min}
                max={CUSTOM_FOCUS_MINUTES.max}
                step={CUSTOM_FOCUS_MINUTES.step}
                aria-label="Focus minutes"
              >
                <AdaptiveStepperDecrement />
                <AdaptiveStepperValue />
                <AdaptiveStepperIncrement />
              </AdaptiveStepper>
              {stepErrors.customFocusMinutes ? <p className="text-destructive mt-2 text-sm">{stepErrors.customFocusMinutes}</p> : null}
            </div>
            <div>
              <p className="text-foreground text-sm font-semibold">Break minutes</p>
              <AdaptiveStepper
                className="mt-2"
                value={draft.customBreakMinutes ?? CUSTOM_BREAK_MINUTES.default}
                onValueChange={(customBreakMinutes) => setField({ customBreakMinutes })}
                min={CUSTOM_BREAK_MINUTES.min}
                max={CUSTOM_BREAK_MINUTES.max}
                step={CUSTOM_BREAK_MINUTES.step}
                aria-label="Break minutes"
              >
                <AdaptiveStepperDecrement />
                <AdaptiveStepperValue />
                <AdaptiveStepperIncrement />
              </AdaptiveStepper>
              {stepErrors.customBreakMinutes ? <p className="text-destructive mt-2 text-sm">{stepErrors.customBreakMinutes}</p> : null}
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
