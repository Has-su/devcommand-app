import { Task } from '../../types';
import { useAppStore } from '../../store/app-store';
import { Badge } from '../ui/badge';

const COLUMNS: Task['status'][] = [
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'completed',
  'blocked',
];

export function KanbanBoard({ tasks }: { tasks: Task[] }) {
  const { updateTask } = useAppStore();

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((status) => (
        <div
          key={status}
          className="w-64 flex-shrink-0 bg-slate-50 p-3 rounded-lg border border-border"
        >
          <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">
            {status.replace('_', ' ')}
          </h3>
          <div className="space-y-2">
            {tasks
              .filter((t) => t.status === status)
              .map((t) => (
                <div
                  key={t.id}
                  className="p-3 bg-white border border-border rounded shadow-sm space-y-2"
                >
                  <p className="text-sm font-medium text-slate-900">{t.title}</p>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{t.priority}</Badge>
                    <select
                      className="text-xs border border-border rounded p-1 bg-white"
                      value={t.status}
                      onChange={(e) =>
                        updateTask(t.id, { status: e.target.value as Task['status'] })
                      }
                    >
                      {COLUMNS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
