import { useAppStore } from '../../store/app-store';
import { Badge } from '../ui/badge';

export function TasksTab({ projectId }: { projectId: string }) {
  const tasks = useAppStore(state => state.tasks.filter(t => t.projectId === projectId));

  if (tasks.length === 0) return <p className="text-slate-500 p-4">No tasks found for this project.</p>;

  return (
    <div className="space-y-2">
      {tasks.map(task => (
        <div key={task.id} className="flex items-center justify-between p-4 bg-white border border-border rounded-lg">
          <span className="font-medium text-sm">{task.title}</span>
          <Badge variant={task.status === 'completed' ? 'success' : 'outline'}>{task.status}</Badge>
        </div>
      ))}
    </div>
  );
}
