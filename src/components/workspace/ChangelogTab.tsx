import { useAppStore } from '../../store/app-store';
import { format, parseISO } from 'date-fns';

export function ChangelogTab({ projectId }: { projectId: string }) {
  const sessions = useAppStore(state => state.sessions.filter(s => s.projectId === projectId))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sessions.length === 0) return <p className="text-slate-500 p-4">No journal entries for this project.</p>;

  return (
    <div className="space-y-4">
      {sessions.map(s => (
        <div key={s.id} className="p-4 bg-white border border-border rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-medium">{format(parseISO(s.date), 'MMM d, yyyy')}</h4>
          </div>
          <p className="text-sm text-slate-600">{s.accomplishments}</p>
        </div>
      ))}
    </div>
  );
}
