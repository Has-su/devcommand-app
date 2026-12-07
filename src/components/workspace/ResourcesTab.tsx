import { useAppStore } from '../../store/app-store';

export function ResourcesTab({ projectId }: { projectId: string }) {
  const resources = useAppStore(state => state.resources.filter(r => r.projectId === projectId));

  return (
    <div className="space-y-2">
      {resources.length === 0 ? <p className="text-slate-500 p-4">No resources.</p> : resources.map(r => (
        <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="block p-3 border border-border rounded-lg hover:bg-slate-50">
          {r.title} <span className="text-xs text-indigo-600">({r.type})</span>
        </a>
      ))}
    </div>
  );
}
