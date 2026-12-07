import { useState } from 'react';
import { Project } from '../../types';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';
import { Slider } from '../ui/slider';
import { Select } from '../ui/select';

interface ProjectFormProps {
  initialData?: Project;
  onSubmit: (data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export function ProjectForm({ initialData, onSubmit, onCancel }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    description: initialData?.description || '',
    category: initialData?.category || 'General',
    status: initialData?.status || 'idea',
    priority: initialData?.priority || 'medium',
    progress: initialData?.progress || 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as any);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Project Name">
        <input 
          className="w-full p-2 border border-border rounded-lg"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          required
        />
      </FormField>
      
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Status">
          <Select 
            value={formData.status}
            onChange={v => setFormData({...formData, status: v as any})}
            options={['idea', 'planning', 'in_progress', 'on_hold', 'completed', 'archived'].map(s => ({label: s, value: s}))}
          />
        </FormField>
        <FormField label="Priority">
          <Select 
            value={formData.priority}
            onChange={v => setFormData({...formData, priority: v as any})}
            options={['low', 'medium', 'high', 'critical'].map(s => ({label: s, value: s}))}
          />
        </FormField>
      </div>

      <FormField label={`Progress (${formData.progress}%)`}>
        <Slider value={formData.progress} onChange={v => setFormData({...formData, progress: v})} />
      </FormField>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Project</Button>
      </div>
    </form>
  );
}
