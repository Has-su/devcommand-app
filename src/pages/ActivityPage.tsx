import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Card } from '../components/ui/card';
import { format, parseISO } from 'date-fns';

export function ActivityPage() {
  const { sessions, projects } = useAppStore();
  const [projectFilter, setProjectFilter] = useState('all');

  const filteredSessions = sessions.filter(s => 
    projectFilter === 'all' || s.projectId === projectFilter
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <PageHeader title="Development Journal" />

      <div className="flex gap-4">
        <select 
          className="p-2 border border-border rounded-lg"
          onChange={(e) => setProjectFilter(e.target.value)}
        >
          <option value="all">All Projects</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>

      <div className="space-y-4">
        {filteredSessions.length === 0 && <p className="text-slate-500 text-center py-10">No sessions recorded.</p>}
        {filteredSessions.map(s => (
          <Card key={s.id} className="p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-indigo-700">{format(parseISO(s.date), 'PPPP')}</h3>
              <span className="text-sm font-medium text-slate-500">{projects.find(p => p.id === s.projectId)?.name}</span>
            </div>
            <div className="space-y-2">
              <p className="text-sm"><strong className="text-slate-700">Accomplished:</strong> {s.accomplishments}</p>
              <p className="text-sm"><strong className="text-slate-700">Next Action:</strong> {s.nextAction}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
