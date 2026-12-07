import { useAppStore } from '../../store/app-store';

export function RoadmapTab({ projectId }: { projectId: string }) {
  const milestones = useAppStore(state => state.milestones.filter(m => m.projectId === projectId));

  if (milestones.length === 0) return <p className="text-slate-500 p-4">No milestones defined.</p>;

  return (
    <div className="space-y-4">
      {milestones.map(m => (
        <div key={m.id} className="flex items-center justify-between p-4 border border-border rounded-lg bg-white">
          <span className="font-semibold">{m.title}</span>
          <span className="text-xs text-slate-500">{m.status}</span>
        </div>
      ))}
    </div>
  );
}
