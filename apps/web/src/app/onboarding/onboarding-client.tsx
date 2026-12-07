'use client';

import { WizardShell } from '@/components/onboarding/wizard-shell';
import {
  BreakRhythmStep,
  PreviewStep,
  RemindersStep,
  WellnessGoalsStep,
  WorkModeStep,
  WorkStyleStep,
  WorkingHoursStep,
} from '@/components/onboarding/steps';
import { OnboardingProvider, useOnboarding } from '@/features/onboarding/onboarding-provider';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

// Step 7 (preview) owns its own full-bleed layout, no split-panel shell
function OnboardingWizard() {
  const { currentStep } = useOnboarding();

  if (currentStep === 7) {
    return <PreviewStep />;
  }

  let content: React.ReactNode;
  switch (currentStep) {
    case 1:
      content = <WorkModeStep />;
      break;
    case 2:
      content = <WorkingHoursStep />;
      break;
    case 3:
      content = <WorkStyleStep />;
      break;
    case 4:
      content = <WellnessGoalsStep />;
      break;
    case 5:
      content = <BreakRhythmStep />;
      break;
    default:
      content = <RemindersStep />;
  }

  return <WizardShell>{content}</WizardShell>;
}

// keeps ?step= in the url in sync with the wizard, so refresh/back land near the right step
function StepUrlSync() {
  const { currentStep } = useOnboarding();
  const router = useRouter();

  useEffect(() => {
    router.replace(`/onboarding?step=${currentStep}`, { scroll: false });
  }, [currentStep, router]);

  return null;
}

export function OnboardingClient() {
  const searchParams = useSearchParams();
  const initialStep = Math.min(Math.max(Number(searchParams.get('step')) || 1, 1), 7);

  return (
    <OnboardingProvider initialStep={initialStep}>
      <StepUrlSync />
      <OnboardingWizard />
    </OnboardingProvider>
  );
}
