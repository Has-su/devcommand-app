import { useState } from 'react';
import { DevelopmentSession } from '../../types';
import { Button } from '../ui/button';
import { FormField } from '../ui/form-field';

export function SessionForm({ projectId, onClose, onSave }: { projectId: string, onClose: () => void, onSave: (data: any) => void }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    workedOn: '',
    accomplishments: '',
    nextAction: '',
    durationMinutes: 0
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
      <FormField label="Date"><input type="date" required className="w-full p-2 border border-border rounded-lg" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} /></FormField>
      <FormField label="What I worked on"><textarea required className="w-full p-2 border border-border rounded-lg" value={formData.workedOn} onChange={e => setFormData({...formData, workedOn: e.target.value})} /></FormField>
      <FormField label="Accomplishments"><textarea required className="w-full p-2 border border-border rounded-lg" value={formData.accomplishments} onChange={e => setFormData({...formData, accomplishments: e.target.value})} /></FormField>
      <FormField label="Next Action"><input required className="w-full p-2 border border-border rounded-lg" value={formData.nextAction} onChange={e => setFormData({...formData, nextAction: e.target.value})} /></FormField>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button type="submit">Log Session</Button>
      </div>
    </form>
  );
}
