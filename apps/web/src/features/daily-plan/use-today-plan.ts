'use client';

import { useCallback, useEffect, useState } from 'react';
import { createTask, updateTask } from '@/features/tasks/tasks.api';
import type { CreateTaskInputDTO, TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';
import { getTodayPlan } from './daily-plan.api';
import type { DailyPlanWithTasks } from './daily-plan.types';

// shared between Dashboard and Planner -> both show "today's plan" with the ability to add/complete tasks
export function useTodayPlan() {
  const [plan, setPlan] = useState<DailyPlanWithTasks | null>(null);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(() => getTodayPlan().then(setPlan), []);

  useEffect(() => {
    refetch().finally(() => setLoading(false));
  }, [refetch]);

  // completing is one-way -> the backend locks a task's status once it's COMPLETED, so there's no "uncheck"
  const completeTask = useCallback(async (task: TaskResponseDTO) => {
    if (task.status === 'COMPLETED') return;

    setPlan((current) =>
      current ? { ...current, tasks: current.tasks.map((t) => (t.id === task.id ? { ...t, status: 'COMPLETED' } : t)) } : current,
    );

    try {
      const updated = await updateTask(task.id, { status: 'COMPLETED' });
      setPlan((current) => (current ? { ...current, tasks: current.tasks.map((t) => (t.id === task.id ? updated : t)) } : current));
    } catch {
      setPlan((current) => (current ? { ...current, tasks: current.tasks.map((t) => (t.id === task.id ? task : t)) } : current));
    }
  }, []);

  const addTask = useCallback(async (input: CreateTaskInputDTO) => {
    const created = await createTask(input);

    setPlan((current) => (current ? { ...current, tasks: [...current.tasks, created] } : current));
  }, []);

  return { plan, loading, completeTask, addTask, refetch };
}
