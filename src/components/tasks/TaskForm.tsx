import { useState } from 'react';
import { Task } from '../../types';
import { useAppStore } from '../../store/app-store';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';
import { Select } from '../ui/select';

export function TaskForm({ initialData, onClose }: { initialData?: Partial<Task>; onClose: () => void }) {
  const { projects, addTask, updateTask } = useAppStore();
  const [formData, setFormData] = useState({
    projectId: initialData?.projectId || projects[0]?.id || '',
    title: initialData?.title || '',
    status: initialData?.status || 'todo',
    priority: initialData?.priority || 'medium',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (initialData?.id) {
      updateTask(initialData.id, formData);
    } else {
      addTask({ 
        ...formData, 
        id: crypto.randomUUID(), 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      } as Task);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Project">
        <Select 
          value={formData.projectId} 
          onChange={v => setFormData({...formData, projectId: v})} 
          options={projects.map(p => ({ label: p.name, value: p.id }))} 
        />
      </FormField>
      <FormField label="Title">
        <input className="w-full p-2 border border-border rounded-lg" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
      </FormField>
      <div className="flex gap-4">
        <FormField label="Status">
          <Select value={formData.status} onChange={v => setFormData({...formData, status: v as any})} options={['backlog', 'todo', 'in_progress', 'in_review', 'completed', 'blocked'].map(s => ({label: s, value: s}))} />
        </FormField>
        <FormField label="Priority">
          <Select value={formData.priority} onChange={v => setFormData({...formData, priority: v as any})} options={['low', 'medium', 'high', 'critical'].map(s => ({label: s, value: s}))} />
        </FormField>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button type="submit">Save Task</Button>
      </div>
    </form>
  );
}
