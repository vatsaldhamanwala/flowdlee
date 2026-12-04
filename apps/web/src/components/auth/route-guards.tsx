'use client';

import { useAuth } from '@/providers/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Loading…</p>
    </div>
  );
}

// guard for pages that need a logged-in user
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login');
    }
  }, [status, router]);

  if (status !== 'authenticated') {
    return <FullPageLoader />;
  }

  return <>{children}</>;
}

// guard for /login and /register: logged-in people go straight to the dashboard,
// but anyone who hasn't finished onboarding yet goes there first
export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { status, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace(user?.onboardingCompleted ? '/dashboard' : '/onboarding');
    }
  }, [status, user, router]);

  if (status !== 'unauthenticated') {
    return <FullPageLoader />;
  }

  return <>{children}</>;
}

// guard for pages that require onboarding to be finished first (e.g. the dashboard)
export function RequireOnboardingComplete({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && !user.onboardingCompleted) {
      router.replace('/onboarding');
    }
  }, [user, router]);

  if (!user?.onboardingCompleted) {
    return <FullPageLoader />;
  }

  return <>{children}</>;
}
