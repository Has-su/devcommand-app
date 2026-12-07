import { useAppStore } from '../../store/app-store';

export function NotesTab({ projectId }: { projectId: string }) {
  const notes = useAppStore(state => state.notes.filter(n => n.projectId === projectId));

  return (
    <div className="space-y-4">
      {notes.length === 0 ? <p className="text-slate-500 p-4">No notes.</p> : notes.map(n => (
        <div key={n.id} className="p-4 border border-border rounded-lg bg-white">
          <h4 className="font-semibold mb-2">{n.title}</h4>
          <p className="text-sm text-slate-600">{n.content}</p>
        </div>
      ))}
    </div>
  );
}
