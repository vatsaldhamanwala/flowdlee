'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TaskRow } from '@/features/tasks/components/task-row';
import { groupTasksByBucket } from '@/features/tasks/group-tasks';
import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

export function TasksForTodayCard({ tasks, onComplete }: { tasks: TaskResponseDTO[]; onComplete: (task: TaskResponseDTO) => void }) {
  const completedCount = tasks.filter((task) => task.status === 'COMPLETED').length;

  // same Next/Later split the Planner uses, shown inline here since this list has no section headings
  const buckets = groupTasksByBucket(tasks);
  const positionLabels = new Map<string, string>([
    ...buckets.next.map((task) => [task.id, 'Next'] as const),
    ...buckets.later.map((task) => [task.id, 'Later'] as const),
  ]);
  const ordered = [...tasks].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Tasks for today</CardTitle>
        <CardAction className="flex items-center gap-4 self-center">
          <span className="text-muted-foreground text-sm">
            {completedCount} of {tasks.length} done
          </span>
          <Link href="/planner" className="text-primary inline-flex items-center gap-1 text-sm font-medium">
            Open planner <ArrowRight className="size-3.5" />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {tasks.length === 0 ? (
          <p className="text-muted-foreground py-6 text-center text-sm">
            No tasks yet for today.{' '}
            <Link href="/planner" className="text-primary font-medium">
              Add one in the planner
            </Link>
            .
          </p>
        ) : (
          ordered.map((task) => <TaskRow key={task.id} task={task} onComplete={onComplete} positionLabel={positionLabels.get(task.id)} />)
        )}
      </CardContent>
    </Card>
  );
}
