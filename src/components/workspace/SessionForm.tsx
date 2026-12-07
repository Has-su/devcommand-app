import { useState } from 'react';
import { DevelopmentSession } from '../../types';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';

interface SessionFormProps {
  projectId: string;
  onClose: () => void;
  onSave: (data: Omit<DevelopmentSession, 'id' | 'createdAt'>) => void;
}

export function SessionForm({ projectId, onClose, onSave }: SessionFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    workedOn: '',
    accomplishments: '',
    nextAction: '',
    durationMinutes: 0,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...formData, projectId });
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Date">
          <input
            type="date"
            required
            className="w-full p-2 border border-border rounded-lg text-sm"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </FormField>
        <FormField label="Duration (minutes, optional)">
          <input
            type="number"
            min={0}
            className="w-full p-2 border border-border rounded-lg text-sm"
            value={formData.durationMinutes}
            onChange={(e) =>
              setFormData({ ...formData, durationMinutes: Number(e.target.value) })
            }
          />
        </FormField>
      </div>
      <FormField label="What I worked on">
        <textarea
          required
          className="w-full p-2 border border-border rounded-lg text-sm"
          value={formData.workedOn}
          onChange={(e) => setFormData({ ...formData, workedOn: e.target.value })}
        />
      </FormField>
      <FormField label="Accomplishments">
        <textarea
          required
          className="w-full p-2 border border-border rounded-lg text-sm"
          value={formData.accomplishments}
          onChange={(e) => setFormData({ ...formData, accomplishments: e.target.value })}
        />
      </FormField>
      <FormField label="Next Action">
        <input
          required
          className="w-full p-2 border border-border rounded-lg text-sm"
          value={formData.nextAction}
          onChange={(e) => setFormData({ ...formData, nextAction: e.target.value })}
        />
      </FormField>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Log Session</Button>
      </div>
    </form>
  );
}
