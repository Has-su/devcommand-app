import { useState } from 'react';
import { Milestone } from '../../types';
import { useAppStore } from '../../store/app-store';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';
import { Select } from '../ui/select';

export function MilestoneForm({ onClose, initialData }: { onClose: () => void, initialData?: Partial<Milestone> }) {
  const { projects, addMilestone, updateMilestone } = useAppStore();
  const [formData, setFormData] = useState({
    projectId: initialData?.projectId || projects[0]?.id || '',
    title: initialData?.title || '',
    dueDate: initialData?.dueDate || new Date().toISOString().split('T')[0],
    status: initialData?.status || 'upcoming',
    priority: initialData?.priority || 'medium',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (initialData?.id) {
      updateMilestone(initialData.id, formData);
    } else {
      addMilestone({ ...formData, id: crypto.randomUUID() } as Milestone);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Project">
        <Select value={formData.projectId} onChange={v => setFormData({...formData, projectId: v})} options={projects.map(p => ({label: p.name, value: p.id}))} />
      </FormField>
      <FormField label="Title">
        <input className="w-full p-2 border border-border rounded-lg" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
      </FormField>
      <FormField label="Due Date">
        <input type="date" className="w-full p-2 border border-border rounded-lg" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} required />
      </FormField>
      <div className="flex gap-4">
         <FormField label="Status">
          <Select value={formData.status} onChange={v => setFormData({...formData, status: v as any})} options={['upcoming', 'in_progress', 'completed', 'delayed'].map(s => ({label: s, value: s}))} />
         </FormField>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
