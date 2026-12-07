import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { Badge } from '../components/ui/badge';
import { Select } from '../components/ui/select';
import { FormField } from '../components/ui/form-field';
import { Idea } from '../types';

export function IdeasPage() {
  const { ideas, addIdea, updateIdea, convertIdeaToProject } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState<Idea['priority']>('medium');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    addIdea({
      id: crypto.randomUUID(),
      title,
      description,
      category,
      tags: [],
      priority,
      status: 'inbox',
      createdAt: now,
      updatedAt: now,
    });
    setTitle('');
    setDescription('');
    setCategory('General');
    setPriority('medium');
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <PageHeader
        title="Ideas Inbox"
        action={<Button onClick={() => setIsModalOpen(true)}>Add Idea</Button>}
      />

      {ideas.length === 0 ? (
        <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-xl bg-white">
          <p className="text-slate-500 text-sm">
            No ideas captured yet. Add your first concept to evaluate it.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {ideas.map((i) => (
            <div
              key={i.id}
              className="p-4 bg-white border border-border rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-slate-900">{i.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{i.description}</p>
                <div className="mt-2 flex gap-2">
                  <Badge variant="outline">{i.category}</Badge>
                  <Badge variant="outline">{i.priority}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-36">
                  <Select
                    value={i.status}
                    onChange={(v) => updateIdea(i.id, { status: v as Idea['status'] })}
                    options={[
                      { label: 'Inbox', value: 'inbox' },
                      { label: 'Evaluating', value: 'evaluating' },
                      { label: 'Approved', value: 'approved' },
                      { label: 'Rejected', value: 'rejected' },
                      { label: 'Converted', value: 'converted' },
                    ]}
                  />
                </div>
                {i.status !== 'converted' && (
                  <Button variant="secondary" onClick={() => convertIdeaToProject(i.id)}>
                    Convert to Project
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Idea">
        <form className="space-y-4" onSubmit={handleCreate}>
          <FormField label="Title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Idea title"
              className="w-full p-2 border border-border rounded-lg text-sm"
              required
            />
          </FormField>
          <FormField label="Description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the concept"
              className="w-full p-2 border border-border rounded-lg text-sm"
              rows={3}
              required
            />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category">
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 border border-border rounded-lg text-sm"
              />
            </FormField>
            <FormField label="Priority">
              <Select
                value={priority}
                onChange={(v) => setPriority(v as Idea['priority'])}
                options={['low', 'medium', 'high', 'critical'].map((p) => ({
                  label: p,
                  value: p,
                }))}
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Idea</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
