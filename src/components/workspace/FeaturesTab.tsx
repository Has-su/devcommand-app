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

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Feature['status']>('planned');
  const [priority, setPriority] = useState<Feature['priority']>('medium');

  const projectFeatures = features.filter(
    (f) => f.projectId === projectId && f.name.toLowerCase().includes(search.toLowerCase())
  );

  const openNewModal = () => {
    setEditingFeature(null);
    setName('');
    setDescription('');
    setStatus('planned');
    setPriority('medium');
    setIsModalOpen(true);
  };

  const openEditModal = (feature: Feature) => {
    setEditingFeature(feature);
    setName(feature.name);
    setDescription(feature.description);
    setStatus(feature.status);
    setPriority(feature.priority);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const now = new Date().toISOString();

    if (editingFeature) {
      updateFeature(editingFeature.id, {
        name,
        description,
        status,
        priority,
      });
    } else {
      addFeature({
        id: crypto.randomUUID(),
        projectId,
        name,
        description,
        status,
        priority,
        category: 'General',
        taskIds: [],
        createdAt: now,
        updatedAt: now,
      });
    }
    setIsModalOpen(false);
    setEditingFeature(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-4">
        <input
          placeholder="Search features..."
          className="p-2 border border-border rounded-lg w-64 text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button onClick={openNewModal}>Add Feature</Button>
      </div>

      <div className="grid gap-2">
        {projectFeatures.length === 0 ? (
          <p className="text-slate-500 p-4 text-sm">No features found for this project.</p>
        ) : (
          projectFeatures.map((f) => (
            <div
              key={f.id}
              className="p-4 bg-white border border-border rounded-lg flex justify-between items-center"
            >
              <div>
                <h4 className="font-semibold text-slate-900">{f.name}</h4>
                {f.description && (
                  <p className="text-sm text-slate-500 mt-0.5">{f.description}</p>
                )}
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">{f.status}</Badge>
                  <Badge variant="outline">{f.priority}</Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => openEditModal(f)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => deleteFeature(f.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingFeature ? 'Edit Feature' : 'New Feature'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-border rounded-lg text-sm"
              required
            />
          </FormField>
          <FormField label="Description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-border rounded-lg text-sm"
              rows={3}
            />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Status">
              <Select
                name="status"
                value={status}
                onChange={(v) => setStatus(v as Feature['status'])}
                options={[
                  'planned',
                  'in_development',
                  'completed',
                  'postponed',
                  'cancelled',
                ].map((s) => ({ label: s, value: s }))}
              />
            </FormField>
            <FormField label="Priority">
              <Select
                name="priority"
                value={priority}
                onChange={(v) => setPriority(v as Feature['priority'])}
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
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
