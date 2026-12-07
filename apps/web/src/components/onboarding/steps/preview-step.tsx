'use client';

import { Button } from '@/components/motion/button/base';
import { StatefulButton, type ButtonState } from '@/components/motion/button/stateful';
import { confetti } from '@/components/motion/confetti';
import { SuggestionBox } from '@/components/onboarding/suggestion-box';
import { Card } from '@/components/ui/card';
import { formatTime12h, previewFocusWindowSuggestion, REMINDER_STYLE_SHORT_LABEL } from '@/features/onboarding/onboarding-copy';
import { previewPreferences } from '@/features/onboarding/onboarding-preview';
import { useOnboarding } from '@/features/onboarding/onboarding-provider';
import { useAuth } from '@/providers/auth-provider';
import { Activity, ArrowRight, Bell, Clock, Coffee, Eye, SlidersHorizontal, Target } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

export function PreviewStep() {
  const { draft, jumpToStep, submit, submitError } = useOnboarding();
  const { updateUser } = useAuth();
  const router = useRouter();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<ButtonState>('idle');

  const preview = previewPreferences(draft);
  const suggestion = previewFocusWindowSuggestion(draft.workStartTime);

  async function handleStartMyDay() {
    setState('loading');
    const result = await submit();

    if (!result) {
      setState('error');
      return;
    }

    setState('success');
    updateUser({ onboardingCompleted: true });
    if (buttonRef.current) confetti({ origin: buttonRef.current });

    setTimeout(() => router.push('/dashboard'), 650);
  }

  return (
    <div className="bg-background min-h-screen p-6 lg:p-10">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-lg">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M12 2C8 6 6 9 6 13a6 6 0 0 0 12 0c0-4-2-7-6-11Z" fill="currentColor" />
          </svg>
        </span>
        <span className="text-primary text-lg font-semibold">Flowdlee</span>
      </div>

      <div className="mx-auto mt-12 max-w-3xl text-center">
        <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Your plan</p>
        <h1 className="text-foreground mt-2 text-4xl font-bold">Your workday rhythm is ready.</h1>
        <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-base">
          Here is the schedule we built from your answers. Nothing is locked in. You can adjust any of it after you start.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        <Card size="sm">
          <div className="px-(--card-spacing)">
            <span className="bg-primary-tint text-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <Target className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Focus session</p>
            <p className="text-foreground mt-1 text-xl font-bold">{preview ? `${preview.focusDurationMinutes} min` : '—'}</p>
          </div>
        </Card>

        <Card size="sm" variant="cream">
          <div className="px-(--card-spacing)">
            <span className="bg-gold/20 text-gold-ink flex h-10 w-10 items-center justify-center rounded-lg">
              <Coffee className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Short break</p>
            <p className="text-foreground mt-1 text-xl font-bold">{preview ? `${preview.shortBreakDurationMinutes} min` : '—'}</p>
          </div>
        </Card>

        <Card size="sm">
          <div className="px-(--card-spacing)">
            <span className="bg-primary-tint text-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <Eye className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Eye rest</p>
            <p className="text-foreground mt-1 text-xl font-bold">
              {preview ? (preview.eyeRestIntervalMinutes ? `Every ${preview.eyeRestIntervalMinutes} min` : 'Off') : '—'}
            </p>
          </div>
        </Card>

        <Card size="sm">
          <div className="px-(--card-spacing)">
            <span className="bg-primary-tint text-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <Activity className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Stretch</p>
            <p className="text-foreground mt-1 text-xl font-bold">{preview ? `Every ${preview.stretchIntervalMinutes} min` : '—'}</p>
          </div>
        </Card>

        <Card size="sm">
          <div className="px-(--card-spacing)">
            <span className="bg-primary-tint text-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <Clock className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Working hours</p>
            <p className="text-foreground mt-1 text-xl font-bold">
              {draft.workStartTime && draft.workEndTime ? `${formatTime12h(draft.workStartTime)} to ${formatTime12h(draft.workEndTime)}` : '—'}
            </p>
          </div>
        </Card>

        <Card size="sm">
          <div className="px-(--card-spacing)">
            <span className="bg-primary-tint text-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <Bell className="h-5 w-5" />
            </span>
            <p className="text-muted-foreground mt-4 text-sm">Reminders</p>
            <p className="text-foreground mt-1 text-xl font-bold">{draft.reminderStyle ? REMINDER_STYLE_SHORT_LABEL[draft.reminderStyle] : '—'}</p>
          </div>
        </Card>
      </div>

      <div className="mx-auto mt-6 max-w-3xl">
        {suggestion ? <SuggestionBox description={suggestion} /> : null}
        {submitError ? <p className="text-destructive mt-4 text-center text-sm">{submitError}</p> : null}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <StatefulButton
          ref={buttonRef}
          state={state}
          onClick={handleStartMyDay}
          size="lg"
          loadingText="Saving…"
          successText="All set!"
          errorText="Try again"
          icon={<ArrowRight className="h-4 w-4" />}
        >
          Start my day
        </StatefulButton>
        <Button variant="outline" size="lg" onClick={() => jumpToStep(1)} disabled={state === 'loading' || state === 'success'}>
          <SlidersHorizontal className="h-4 w-4" />
          Customize setup
        </Button>
      </div>
    </div>
  );
}
