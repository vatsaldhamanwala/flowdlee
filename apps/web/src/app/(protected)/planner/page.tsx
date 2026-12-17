'use client';

import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTodayPlan } from '@/features/daily-plan/use-today-plan';
import { AddTaskForm } from '@/features/planner/components/add-task-form';
import { DailyRhythmCard } from '@/features/planner/components/daily-rhythm-card';
import { TaskGroupSection } from '@/features/planner/components/task-group-section';
import { groupTasksByBucket } from '@/features/tasks/group-tasks';

export default function PlannerPage() {
  const { plan, loading, completeTask, addTask } = useTodayPlan();

  if (loading) {
    return <p className="text-muted-foreground p-6 text-sm">Loading your planner…</p>;
  }

  const tasks = plan?.tasks ?? [];
  const buckets = groupTasksByBucket(tasks);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            {new Date().toLocaleDateString(undefined, { weekday: 'long' })}
          </p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight">Daily planner</h1>
          <p className="text-muted-foreground mt-2 text-base">One thing at a time. Breaks are part of the plan.</p>
        </div>
        <Button disabled title="Coming soon">
          <Play /> Start focus
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-6">
          <AddTaskForm onAdd={addTask} />

          {tasks.length === 0 ? (
            <p className="text-muted-foreground py-6 text-center text-sm">No tasks yet for today. Add your first one above.</p>
          ) : (
            <>
              <TaskGroupSection label="Now" tasks={buckets.now} onComplete={completeTask} />
              <TaskGroupSection label="Next" tasks={buckets.next} onComplete={completeTask} />
              <TaskGroupSection label="Later" tasks={buckets.later} onComplete={completeTask} />
              <TaskGroupSection label="Completed" tasks={buckets.completed} onComplete={completeTask} />
            </>
          )}
        </div>

        <DailyRhythmCard taskCount={tasks.length} />
      </div>
    </div>
  );
}
