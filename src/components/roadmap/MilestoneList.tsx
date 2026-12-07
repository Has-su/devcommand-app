import { Milestone } from '../../types';
import { format, isPast, parseISO } from 'date-fns';
import { Badge } from '../ui/badge';

export function MilestoneList({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="space-y-2">
      {milestones.map(m => (
        <div key={m.id} className="p-4 bg-white border border-border rounded-lg flex justify-between items-center">
          <div>
            <h4 className="font-semibold">{m.title}</h4>
            <p className="text-sm text-slate-500">Due: {format(parseISO(m.dueDate), 'MMM d, yyyy')} 
              {isPast(parseISO(m.dueDate)) && m.status !== 'completed' && <span className="ml-2 text-red-600 font-bold">(Overdue)</span>}
            </p>
          </div>
          <Badge variant={m.status === 'completed' ? 'success' : 'outline'}>{m.status}</Badge>
        </div>
      ))}
    </div>
  );
}
