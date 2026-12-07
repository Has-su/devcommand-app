import { useAppStore } from '../../store/app-store';

export function FeaturesTab({ projectId }: { projectId: string }) {
  const features = useAppStore(state => state.features.filter(f => f.projectId === projectId));

  if (features.length === 0) return <p className="text-slate-500 p-4">No features defined.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {features.map(f => (
        <div key={f.id} className="p-4 border border-border rounded-lg bg-white">
          <h4 className="font-medium">{f.name}</h4>
          <span className="text-xs uppercase text-slate-400">{f.status}</span>
        </div>
      ))}
    </div>
  );
}
