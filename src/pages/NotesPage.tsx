import { useState } from 'react';
import { Pin, PinOff } from 'lucide-react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { FormField } from '../components/ui/form-field';
import { Select } from '../components/ui/select';
import { Note } from '../types';

export function NotesPage() {
  const { notes, projects, addNote, updateNote, deleteNote } = useAppStore();
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [projectId, setProjectId] = useState<string>('');

  const openNewModal = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
    setCategory('General');
    setProjectId('');
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setProjectId(note.projectId || '');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();

    if (editingNote) {
      updateNote(editingNote.id, {
        title,
        content,
        category,
        projectId: projectId || null,
      });
    } else {
      addNote({
        id: crypto.randomUUID(),
        title,
        content,
        category,
        projectId: projectId || null,
        tags: [],
        pinned: false,
        createdAt: now,
        updatedAt: now,
      });
    }

    setIsModalOpen(false);
    setEditingNote(null);
  };

  const sortedNotes = [...notes].sort(
    (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <PageHeader
        title="Notes Library"
        action={<Button onClick={openNewModal}>Add Note</Button>}
      />

      {sortedNotes.length === 0 ? (
        <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-xl bg-white">
          <p className="text-slate-500 text-sm">
            No notes saved yet. Capture technical notes, architecture decisions, or research.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedNotes.map((n) => (
            <div
              key={n.id}
              className="p-5 bg-white border border-border rounded-lg shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-semibold text-slate-900">{n.title}</h3>
                  <button
                    type="button"
                    onClick={() => updateNote(n.id, { pinned: !n.pinned })}
                    className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                    title={n.pinned ? 'Unpin note' : 'Pin note'}
                  >
                    {n.pinned ? (
                      <Pin className="w-4 h-4 text-indigo-600" />
                    ) : (
                      <PinOff className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {n.category}
                  {n.projectId &&
                    ` • ${projects.find((p) => p.id === n.projectId)?.name || 'Project'}`}
                </p>
                <p className="text-sm text-slate-600 mt-3 whitespace-pre-wrap">
                  {n.content}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
                <Button variant="secondary" onClick={() => openEditModal(n)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => deleteNote(n.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingNote ? 'Edit Note' : 'New Note'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-border rounded-lg text-sm"
              required
            />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category">
              <Select
                value={category}
                onChange={setCategory}
                options={[
                  'General',
                  'Technical',
                  'Architecture',
                  'Business Logic',
                  'Research',
                  'Decisions',
                  'Bugs',
                ].map((c) => ({ label: c, value: c }))}
              />
            </FormField>
            <FormField label="Project (Optional)">
              <Select
                value={projectId}
                onChange={setProjectId}
                options={[
                  { label: 'General (No Project)', value: '' },
                  ...projects.map((p) => ({ label: p.name, value: p.id })),
                ]}
              />
            </FormField>
          </div>
          <FormField label="Markdown Content">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-2 border border-border rounded-lg text-sm font-mono"
              rows={6}
              required
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Note</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
