import { Task } from '../../types';
import { Badge } from '../ui/badge';
import { useAppStore } from '../../store/app-store';

export function TaskTable({ tasks }: { tasks: Task[] }) {
  const { projects, deleteTask } = useAppStore();
  
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-left text-xs font-semibold text-slate-500 uppercase border-b border-border">
          <th className="p-3">Title</th>
          <th className="p-3">Project</th>
          <th className="p-3">Status</th>
          <th className="p-3">Priority</th>
          <th className="p-3">Action</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(t => {
          const project = projects.find(p => p.id === t.projectId);
          return (
            <tr key={t.id} className="border-b border-border hover:bg-slate-50">
              <td className="p-3 font-medium">{t.title}</td>
              <td className="p-3 text-sm text-slate-600">{project?.name || 'Unknown'}</td>
              <td className="p-3"><Badge variant="outline">{t.status}</Badge></td>
              <td className="p-3"><Badge>{t.priority}</Badge></td>
              <td className="p-3">
                <button onClick={() => deleteTask(t.id)} className="text-red-600 text-sm hover:underline">Delete</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
