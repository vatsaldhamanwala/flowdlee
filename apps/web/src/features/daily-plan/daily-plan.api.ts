import { apiFetch } from '@/lib/api/client';
import type { DailyPlanWithTasks } from './daily-plan.types';

export function getTodayPlan() {
  return apiFetch<DailyPlanWithTasks>('/daily-plans/today');
}
