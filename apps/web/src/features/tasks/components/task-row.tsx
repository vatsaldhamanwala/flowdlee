'use client';

import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

// shared by the Dashboard and Planner lists. `positionLabel` ("Next", "Later") is for lists that
// don't already group tasks under section headings.
export function TaskRow({
  task,
  onComplete,
  positionLabel,
}: {
  task: TaskResponseDTO;
  onComplete: (task: TaskResponseDTO) => void;
  positionLabel?: string;
}) {
  const completed = task.status === 'COMPLETED';
  const active = task.status === 'ACTIVE';

  const meta = [
    task.estimatedMinutes ? `${task.estimatedMinutes} min` : null,
    completed ? `Finished ${formatTime(task.updatedAt)}` : active ? 'In progress' : (positionLabel ?? null),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className={cn('bg-card flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5', active && 'border-primary border-2')}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        {/* completing is one-way -> the backend locks COMPLETED, so a checked box can't be unchecked */}
        <Checkbox
          checked={completed}
          disabled={completed}
          onCheckedChange={(value) => value === true && onComplete(task)}
          aria-label={`Mark "${task.title}" as completed`}
          className="disabled:opacity-100"
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className={cn('truncate font-medium', completed && 'text-muted-foreground line-through')}>{task.title}</span>
          {meta ? <span className="text-muted-foreground text-sm">{meta}</span> : null}
        </div>
      </div>
      {active ? <Badge>Now</Badge> : null}
    </div>
  );
}
