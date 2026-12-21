'use client';

import { useState } from 'react';
import { Play, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTodayPlan } from '@/features/daily-plan/use-today-plan';
import { AddTaskForm } from '@/features/planner/components/add-task-form';
import { DailyRhythmCard } from '@/features/planner/components/daily-rhythm-card';
import { TaskGroupSection } from '@/features/planner/components/task-group-section';
import { groupTasksByBucket } from '@/features/tasks/group-tasks';
import type { TaskResponseDTO, UpdateTaskInputDTO } from '@/modules/tasks/dto/tasks.dto';
import { EditTaskSheet } from '@/features/tasks/components/edit-task-sheet';

export default function PlannerPage() {
  const { plan, loading, completeTask, addTask, editTask, removeTask } = useTodayPlan();

  const [editingTask, setEditingTask] = useState<TaskResponseDTO | null>(null);
  const [deletingTask, setDeletingTask] = useState<TaskResponseDTO | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (loading) {
    return <p className="text-muted-foreground p-6 text-sm">Loading your planner…</p>;
  }

  const tasks = plan?.tasks ?? [];
  const buckets = groupTasksByBucket(tasks);

  async function handleDelete() {
    if (!deletingTask || deleting) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await removeTask(deletingTask.id);
      setDeletingTask(null);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : 'Could not delete this task. Please try again.');
    } finally {
      setDeleting(false);
    }
  }

  function openDeleteDialog(task: TaskResponseDTO) {
    setDeleteError(null);
    setDeletingTask(task);
  }

  function closeDeleteDialog() {
    if (deleting) return;
    setDeletingTask(null);
    setDeleteError(null);
  }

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
              <TaskGroupSection label="Now" tasks={buckets.now} onComplete={completeTask} onEdit={setEditingTask} onDelete={openDeleteDialog} />
              <TaskGroupSection label="Next" tasks={buckets.next} onComplete={completeTask} onEdit={setEditingTask} onDelete={openDeleteDialog} />
              <TaskGroupSection label="Later" tasks={buckets.later} onComplete={completeTask} onEdit={setEditingTask} onDelete={openDeleteDialog} />
              <TaskGroupSection
                label="Completed"
                tasks={buckets.completed}
                onComplete={completeTask}
                onEdit={setEditingTask}
                onDelete={openDeleteDialog}
              />
            </>
          )}
        </div>

        <DailyRhythmCard taskCount={tasks.length} />
      </div>

      <EditTaskSheet
        open={editingTask !== null}
        task={editingTask}
        onOpenChange={(open: boolean) => {
          if (!open) setEditingTask(null);
        }}
        onSave={async (id: string, changes: UpdateTaskInputDTO) => {
          await editTask(id, changes);
          setEditingTask(null);
        }}
      />

      {deletingTask ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDeleteDialog();
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-task-title"
            aria-describedby="delete-task-description"
            className="bg-background w-full max-w-md rounded-xl border p-6 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="bg-destructive/10 text-destructive flex size-10 items-center justify-center rounded-full">
                <Trash2 className="size-5" />
              </div>
              <h2 id="delete-task-title" className="text-lg font-semibold">
                Delete task?
              </h2>
            </div>

            <p id="delete-task-description" className="text-muted-foreground mt-4 text-sm">
              Are you sure you want to delete <strong className="text-foreground">{deletingTask.title}</strong>? This action cannot be undone.
            </p>

            {deleteError ? (
              <p role="alert" className="text-destructive mt-3 text-sm">
                {deleteError}
              </p>
            ) : null}

            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="outline" disabled={deleting} onClick={closeDeleteDialog}>
                Cancel
              </Button>
              <Button type="button" variant="destructive" disabled={deleting} onClick={handleDelete}>
                {deleting ? 'Deleting…' : 'Delete task'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
