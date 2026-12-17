'use client';

import { ActiveFocusCard } from '@/features/dashboard/components/active-focus-card';
import { BreakHealthCard } from '@/features/dashboard/components/break-health-card';
import { GentleReminderCard } from '@/features/dashboard/components/gentle-reminder-card';
import { Greeting } from '@/features/dashboard/components/greeting';
import { NextBreakCard } from '@/features/dashboard/components/next-break-card';
import { TasksForTodayCard } from '@/features/dashboard/components/tasks-for-today-card';
import { WeeklyRhythmCard } from '@/features/dashboard/components/weekly-rhythm-card';
import { useTodayPlan } from '@/features/daily-plan/use-today-plan';

export default function DashboardPage() {
  const { plan, loading, completeTask } = useTodayPlan();

  if (loading) {
    return <p className="text-muted-foreground p-6 text-sm">Loading your dashboard…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <Greeting />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ActiveFocusCard />
        <NextBreakCard />
        <BreakHealthCard />
      </div>

      <GentleReminderCard />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
        <TasksForTodayCard tasks={plan?.tasks ?? []} onComplete={completeTask} />
        <WeeklyRhythmCard />
      </div>
    </div>
  );
}
