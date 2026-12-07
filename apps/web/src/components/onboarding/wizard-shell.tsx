'use client';

import { STEP_DEFS } from '@/features/onboarding/onboarding.constants';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProTipCard } from './pro-tip-card';

const TOTAL_NUMBERED_STEPS = 6;

export function WizardShell({ children }: { children: React.ReactNode }) {
  const { currentStep, goNext, goBack, skipWellnessGoals } = useOnboarding();
  const stepDef = STEP_DEFS.find((s) => s.step === currentStep) ?? STEP_DEFS[0];

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left panel */}
      <div className="bg-surface-soft border-border flex min-h-128 flex-col border-b p-10 lg:min-h-screen lg:border-r lg:border-b-0 lg:p-16">
        <div className="flex items-center gap-2">
          <span className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path d="M12 2C8 6 6 9 6 13a6 6 0 0 0 12 0c0-4-2-7-6-11Z" fill="currentColor" />
            </svg>
          </span>
          <span className="text-primary text-lg font-semibold">Flowdlee</span>
        </div>

        <div className="flex flex-1 flex-col justify-center space-y-6">
          <div>
            <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
              Step {currentStep} of {TOTAL_NUMBERED_STEPS}
            </p>
            <div className="bg-muted mt-3 h-1.5 w-full max-w-md overflow-hidden rounded-full">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / TOTAL_NUMBERED_STEPS) * 100}%` }}
              />
            </div>
          </div>

          <h1 className="text-foreground max-w-md text-3xl font-bold lg:text-4xl">{stepDef.title}</h1>
          <p className="text-muted-foreground max-w-md text-base">{stepDef.subtitle}</p>

          <ProTipCard tip={stepDef.proTip} />
        </div>
      </div>

      {/* Right panel */}
      <div className="bg-background flex flex-col p-6 lg:p-16">
        <div className="flex flex-1 flex-col justify-center gap-6 py-8">{children}</div>

        <div className="mt-auto">
          <p className="text-muted-foreground text-center text-sm">No pressure. You can change this later.</p>
          <div className="border-border mt-4 flex items-center justify-between border-t pt-4">
            <button
              type="button"
              onClick={goBack}
              disabled={currentStep === 1}
              className={cn(
                'text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-opacity',
                currentStep === 1 ? 'pointer-events-none opacity-40' : 'hover:opacity-70',
              )}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <div className="flex items-center gap-4">
              {currentStep === 4 ? (
                <button type="button" onClick={skipWellnessGoals} className="text-muted-foreground hover:text-foreground text-sm font-medium">
                  Skip for now
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => goNext()}
                className="bg-primary text-primary-foreground hover:bg-primary-hover inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
