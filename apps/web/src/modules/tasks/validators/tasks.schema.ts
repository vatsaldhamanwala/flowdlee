import { TaskPriority, TaskStatus } from '@/generated/prisma';
import { TASK } from '@/constants/api-response-error-messages';
import { DATE_YYYY_MM_DD, isValidCalendarDate } from '@/server/helpers/validation-rules';
import { z } from 'zod';

const dateString = z.string(TASK.INVALID_DATE).regex(DATE_YYYY_MM_DD, TASK.INVALID_DATE).refine(isValidCalendarDate, TASK.INVALID_DATE);

export const createTaskSchema = z.strictObject({
  title: z.string('Title is required.').trim().min(1, 'Title is required.').max(200, 'Title is too long.'),
  description: z.string().trim().max(2000, 'Description is too long.').optional(),
  priority: z.enum(TaskPriority).optional(),
  category: z.string().trim().max(50, 'Category is too long.').optional(),
  estimatedMinutes: z.number().int().min(1).max(600).optional(),
  dueTime: z.iso.datetime({ offset: true, error: 'dueTime must be a valid ISO datetime.' }).optional(),
  dailyPlanId: z.uuid(TASK.INVALID_DAILY_PLAN_ID).optional(),
  useForAiPlanning: z.boolean().optional(),
});

export const updateTaskSchema = z
  .strictObject({
    title: z.string().trim().min(1, 'Title is required.').max(200, 'Title is too long.').optional(),
    description: z.string().trim().max(2000, 'Description is too long.').nullable().optional(),
    priority: z.enum(TaskPriority).optional(),
    category: z.string().trim().max(50, 'Category is too long.').nullable().optional(),
    estimatedMinutes: z.number().int().min(1).max(600).optional(),
    actualMinutes: z.number().int().min(0).max(600).optional(),
    dueTime: z.iso.datetime({ offset: true, error: 'dueTime must be a valid ISO datetime.' }).nullable().optional(),
    status: z.enum(TaskStatus).optional(),
    dailyPlanId: z.uuid(TASK.INVALID_DAILY_PLAN_ID).nullable().optional(),
    useForAiPlanning: z.boolean().optional(),
  })
  // an empty body changes nothing, so it's a mistake
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Send at least one setting to update.',
  });

export const listTasksQuerySchema = z.object({
  date: dateString.optional(),
  status: z.enum(TaskStatus).optional(),
});

export const taskIdPathParamSchema = z.object({
  id: z.uuid(TASK.INVALID_ID),
});

export const reorderTasksSchema = z
  .strictObject({
    taskIds: z.array(z.uuid(TASK.INVALID_TASK_IDS)).min(1, TASK.INVALID_TASK_IDS),
  })
  .refine((data) => new Set(data.taskIds).size === data.taskIds.length, {
    message: TASK.INVALID_TASK_IDS,
    path: ['taskIds'],
  });

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ListTasksQueryInput = z.infer<typeof listTasksQuerySchema>;
export type ReorderTasksInput = z.infer<typeof reorderTasksSchema>;
