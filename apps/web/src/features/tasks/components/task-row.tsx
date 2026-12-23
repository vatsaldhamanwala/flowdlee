'use client';

import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Pencil, Trash2 } from 'lucide-react';
import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function TaskRow({
  task,
  onComplete,
  positionLabel,
  onEdit,
  onDelete,
}: {
  task: TaskResponseDTO;
  onComplete: (task: TaskResponseDTO) => void;
  positionLabel?: string;
  onEdit?: (task: TaskResponseDTO) => void;
  onDelete?: (task: TaskResponseDTO) => void;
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

      <div className="flex shrink-0 items-center gap-2">
        {active ? <Badge>Now</Badge> : null}

        {onEdit ? (
          <button
            type="button"
            title="Edit task"
            aria-label={`Edit task: ${task.title}`}
            onClick={() => onEdit(task)}
            className="text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-9 items-center justify-center rounded-md transition-colors"
          >
            <Pencil className="size-4" />
          </button>
        ) : null}

        {onDelete ? (
          <button
            type="button"
            title="Delete task"
            aria-label={`Delete task: ${task.title}`}
            onClick={() => onDelete(task)}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive inline-flex size-9 items-center justify-center rounded-md transition-colors"
          >
            <Trash2 className="size-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
