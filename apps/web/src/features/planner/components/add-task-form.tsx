'use client';

import { Clock, Plus } from 'lucide-react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/motion/select';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { CreateTaskInputDTO } from '@/modules/tasks/dto/tasks.dto';

const DURATION_OPTIONS = [15, 25, 50, 90];

export function AddTaskForm({ onAdd }: { onAdd: (input: CreateTaskInputDTO) => Promise<void> }) {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('50');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || submitting) return;

    setSubmitting(true);
    try {
      await onAdd({ title: title.trim(), estimatedMinutes: Number(duration) });
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    // overflow-visible: the duration dropdown opens below the card and would otherwise get clipped
    <Card size="sm" className="overflow-visible px-4">
      <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <div className="relative flex-1">
          <Plus className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2" aria-hidden />
          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a task"
            aria-label="Task title"
            className="pl-11"
          />
        </div>

        <Select value={duration} onValueChange={setDuration} className="w-36 shrink-0">
          <SelectTrigger className="h-12">
            <Clock className="text-muted-foreground size-4.5 shrink-0" aria-hidden />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DURATION_OPTIONS.map((minutes) => (
              <SelectItem key={minutes} value={String(minutes)}>{`${minutes} min`}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button type="submit" size="lg" disabled={submitting || !title.trim()}>
          Add
        </Button>
      </form>
    </Card>
  );
}
