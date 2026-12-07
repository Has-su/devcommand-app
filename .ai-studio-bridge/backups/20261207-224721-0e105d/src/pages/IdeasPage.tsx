import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { Badge } from '../components/ui/badge';
import { Select } from '../components/ui/select';

export function IdeasPage() {
  const { ideas, addIdea, updateIdea, convertIdeaToProject } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <PageHeader title="Ideas Inbox" />
        <Button onClick={() => setIsModalOpen(true)}>Add Idea</Button>
      </div>

      <div className="grid gap-4">
        {ideas.map(i => (
          <div key={i.id} className="p-4 bg-white border border-border rounded-lg flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{i.title}</h3>
              <p className="text-sm text-slate-600">{i.description}</p>
              <div className="mt-2 flex gap-2">
                <Badge>{i.status}</Badge>
                <Badge variant="outline">{i.category}</Badge>
              </div>
            </div>
            {i.status !== 'converted' && (
              <Button variant="secondary" onClick={() => convertIdeaToProject(i.id)}>Convert to Project</Button>
            )}
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Idea">
        <form className="space-y-4" onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          addIdea({
            id: crypto.randomUUID(),
            title: formData.get('title') as string,
            description: formData.get('description') as string,
            category: 'General',
            tags: [],
            priority: 'medium',
            status: 'inbox',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          setIsModalOpen(false);
        }}>
          <input name="title" placeholder="Title" className="w-full p-2 border border-border rounded" required />
          <textarea name="description" placeholder="Description" className="w-full p-2 border border-border rounded" required />
          <Button type="submit">Submit</Button>
        </form>
      </Modal>
    </div>
  );
}
