'use client';

import Link from 'next/link';
import { Plus, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

function getGreeting(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function Greeting() {
  const { user } = useAuth();
  const now = new Date();

  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
          {now.toLocaleDateString(undefined, { weekday: 'long' })}
        </p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight">
          {getGreeting(now.getHours())}, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-muted-foreground mt-2 text-base">Let&apos;s keep today light and focused.</p>
      </div>

      <div className="flex flex-col items-end gap-3">
        <Button variant="secondary" asChild>
          <Link href="/planner">
            <Plus /> Add task
          </Link>
        </Button>
        <Button disabled title="Coming soon">
          <Play /> Resume focus
        </Button>
      </div>
    </div>
  );
}
