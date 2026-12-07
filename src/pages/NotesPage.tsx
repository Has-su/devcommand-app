import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';

export function NotesPage() {
  const { notes, addNote, updateNote, deleteNote } = useAppStore();
  const [editingNote, setEditingNote] = useState<any>(null);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <PageHeader title="Notes Library" />
        <Button onClick={() => setEditingNote({ title: '', content: '', category: 'General' })}>Add Note</Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {notes.sort((a,b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)).map(n => (
          <div key={n.id} className="p-4 bg-white border border-border rounded-lg shadow-sm">
            <div className="flex justify-between">
              <h3 className="font-semibold">{n.title}</h3>
              <button onClick={() => updateNote(n.id, { pinned: !n.pinned })}>{n.pinned ? '📌' : '📍'}</button>
            </div>
            <p className="text-sm text-slate-600 mt-2 whitespace-pre-wrap">{n.content}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" onClick={() => deleteNote(n.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
