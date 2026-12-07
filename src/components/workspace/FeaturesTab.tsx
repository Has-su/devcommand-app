import { useState } from 'react';
import { useAppStore } from '../../store/app-store';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Modal } from '../ui/modal';
import { FormField } from '../ui/form-field';
import { Select } from '../ui/select';
import { Feature } from '../../types';

export function FeaturesTab({ projectId }: { projectId: string }) {
  const { features, addFeature, updateFeature, deleteFeature } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
  const [search, setSearch] = useState('');

  const projectFeatures = features.filter(f => f.projectId === projectId && f.name.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      status: formData.get('status') as any,
      priority: formData.get('priority') as any,
    };

    if (editingFeature) {
      updateFeature(editingFeature.id, data);
    } else {
      addFeature({
        ...data,
        id: crypto.randomUUID(),
        projectId,
        description: '',
        category: 'General',
        taskIds: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Feature);
    }
    setIsModalOpen(false);
    setEditingFeature(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <input 
          placeholder="Search features..." 
          className="p-2 border border-border rounded-lg w-64"
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button onClick={() => { setEditingFeature(null); setIsModalOpen(true); }}>Add Feature</Button>
      </div>

      <div className="grid gap-2">
        {projectFeatures.map(f => (
          <div key={f.id} className="p-4 bg-white border border-border rounded-lg flex justify-between items-center">
            <div>
              <h4 className="font-semibold">{f.name}</h4>
              <Badge variant="outline">{f.status}</Badge>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => { setEditingFeature(f); setIsModalOpen(true); }}>Edit</Button>
              <Button variant="danger" onClick={() => deleteFeature(f.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingFeature ? "Edit Feature" : "New Feature"}>
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Name"><input name="name" defaultValue={editingFeature?.name} className="w-full p-2 border border-border rounded-lg" required /></FormField>
          <FormField label="Status">
            <Select name="status" value={editingFeature?.status || 'planned'} onChange={() => {}} options={['planned', 'in_development', 'completed', 'postponed', 'cancelled'].map(s => ({label: s, value: s}))} />
          </FormField>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
