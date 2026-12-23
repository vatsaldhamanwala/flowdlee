'use client';

import { useState } from 'react';
import { Dialog } from 'radix-ui';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/motion/select';

import type { TaskPriority } from '@/generated/prisma';
import type { TaskResponseDTO, UpdateTaskInputDTO } from '@/modules/tasks/dto/tasks.dto';

const DURATION_OPTIONS = [15, 25, 50, 90];

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
  { value: 'URGENT', label: 'Urgent' },
];

function toTimeValue(value: string | null) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function toIsoDateTime(time: string, existingValue: string | null) {
  const date = existingValue ? new Date(existingValue) : new Date();

  const [hours, minutes] = time.split(':').map(Number);

  date.setHours(hours, minutes, 0, 0);

  return date.toISOString();
}

// Internal form component.
// Its state is initialized from the selected task.
function EditTaskSheetForm({
  task,
  open,
  onOpenChange,
  onSave,
}: {
  task: TaskResponseDTO;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (id: string, changes: UpdateTaskInputDTO) => Promise<void>;
}) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? '');
  const [duration, setDuration] = useState(task.estimatedMinutes === null ? '' : String(task.estimatedMinutes));
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [category, setCategory] = useState(task.category ?? '');
  const [dueTime, setDueTime] = useState(toTimeValue(task.dueTime));

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const busy = submitting;

  function handleOpenChange(nextOpen: boolean) {
    if (busy) return;

    if (!nextOpen) {
      setError('');
    }

    onOpenChange(nextOpen);
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy) return;

    const changes: UpdateTaskInputDTO = {};

    if (title.trim() !== task.title) {
      changes.title = title.trim();
    }

    const nextDescription = description.trim() || null;

    if (nextDescription !== task.description) {
      changes.description = nextDescription;
    }

    const nextCategory = category.trim() || null;

    if (nextCategory !== task.category) {
      changes.category = nextCategory;
    }

    if (priority !== task.priority) {
      changes.priority = priority;
    }

    const nextDuration = duration === '' ? null : Number(duration);

    if (nextDuration !== task.estimatedMinutes) {
      if (nextDuration !== null) {
        changes.estimatedMinutes = nextDuration;
      }
    }

    const originalTime = toTimeValue(task.dueTime);

    if (dueTime !== originalTime) {
      changes.dueTime = dueTime ? toIsoDateTime(dueTime, task.dueTime) : null;
    }

    if (Object.keys(changes).length === 0) {
      handleOpenChange(false);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onSave(task.id, changes);
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />

        <Dialog.Content className="bg-card text-foreground fixed top-0 right-0 z-50 flex h-full w-full max-w-lg flex-col border-l shadow-xl outline-none">
          <div className="flex items-center justify-between border-b px-6 py-5">
            <div>
              <Dialog.Title className="text-xl font-semibold">Edit task</Dialog.Title>

              <Dialog.Description className="text-muted-foreground mt-1 text-sm">Update the details of your task.</Dialog.Description>
            </div>

            <Button type="button" variant="ghost" size="icon-sm" aria-label="Close" onClick={() => handleOpenChange(false)} disabled={busy}>
              <X />
            </Button>
          </div>

          <form onSubmit={handleSave} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              <div className="space-y-2">
                <Label htmlFor="edit-task-title">Title</Label>
                <Input
                  id="edit-task-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={200}
                  required
                  disabled={busy}
                />
              </div>

              <div className="space-y-2">
                <Label>Duration</Label>
                <Select value={duration} onValueChange={setDuration} className="w-full" disabled={busy}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Not set" />
                  </SelectTrigger>

                  <SelectContent>
                    {DURATION_OPTIONS.map((minutes) => (
                      <SelectItem key={minutes} value={String(minutes)}>
                        {minutes} min
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={priority} onValueChange={(value) => setPriority(value as TaskPriority)} className="w-full" disabled={busy}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {PRIORITY_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-task-category">Category</Label>
                <Input
                  id="edit-task-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  maxLength={50}
                  placeholder="e.g. Work, Personal, Study"
                  disabled={busy}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-task-due-time">Due time</Label>
                <Input id="edit-task-due-time" type="time" value={dueTime} onChange={(event) => setDueTime(event.target.value)} disabled={busy} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-task-description">Description</Label>

                <textarea
                  id="edit-task-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={2000}
                  rows={5}
                  placeholder="Add more details about this task..."
                  disabled={busy}
                  className="border-input bg-card text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/20 w-full resize-y rounded-lg border px-4 py-3 text-sm outline-none focus-visible:ring-3"
                />

                <p className="text-muted-foreground text-right text-xs">{description.length}/2000</p>
              </div>

              {error && (
                <p className="text-destructive text-sm" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t px-6 py-5">
              <Button type="button" variant="secondary" onClick={() => handleOpenChange(false)} disabled={busy}>
                Cancel
              </Button>

              <Button type="submit" disabled={busy || !title.trim()}>
                {submitting ? 'Saving...' : 'Save changes'}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// Public component.
// A new task ID creates a fresh form state.
export function EditTaskSheet({
  task,
  open,
  onOpenChange,
  onSave,
}: {
  task: TaskResponseDTO | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (id: string, changes: UpdateTaskInputDTO) => Promise<void>;
}) {
  if (!open || !task) return null;

  return <EditTaskSheetForm key={task.id} task={task} open={open} onOpenChange={onOpenChange} onSave={onSave} />;
}
