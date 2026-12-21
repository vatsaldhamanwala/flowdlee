import { TaskRow } from '@/features/tasks/components/task-row';
import type { TaskResponseDTO } from '@/modules/tasks/dto/tasks.dto';

export function TaskGroupSection({
  label,
  tasks,
  onComplete,
  onEdit,
  onDelete,
}: {
  label: string;
  tasks: TaskResponseDTO[];
  onComplete: (task: TaskResponseDTO) => void;
  onEdit: (task: TaskResponseDTO) => void;
  onDelete: (task: TaskResponseDTO) => void;
}) {
  if (tasks.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex items-baseline gap-2 text-xs tracking-wide uppercase">
        <span className="text-foreground font-semibold">{label}</span>
        <span className="text-muted-foreground font-medium">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </h2>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} onComplete={onComplete} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}
