import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OnboardingClient } from './onboarding-client';

export const metadata: Metadata = {
  title: 'Set up your workday · Flowdlee',
};

export default function OnboardingPage() {
  return (
    <Suspense>
      <OnboardingClient />
    </Suspense>
  );
}
