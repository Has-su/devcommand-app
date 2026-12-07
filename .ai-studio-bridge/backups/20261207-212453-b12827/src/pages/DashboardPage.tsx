import { useEffect } from 'react';
import { useAppStore } from '../store/app-store';
import { StatCard } from '../components/ui/stat-card';
import { PageHeader } from '../components/ui/page-header';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { format, isPast, parseISO } from 'date-fns';
import { Plus, CheckSquare, Lightbulb, Pencil, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';

export function DashboardPage() {
  const { projects, tasks, milestones, activities, seedData } = useAppStore();

  useEffect(() => {
    if (projects.length === 0) seedData();
  }, [projects.length, seedData]);

  const activeProjects = projects.filter(p => p.status === 'in_progress');
  const completedProjects = projects.filter(p => p.status === 'completed');
  const onHoldProjects = projects.filter(p => p.status === 'on_hold');
  const openTasks = tasks.filter(t => t.status !== 'completed');
  const overdueTasks = tasks.filter(t => t.dueDate && isPast(parseISO(t.dueDate)) && t.status !== 'completed');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <PageHeader title="Dashboard" />
        <div className="flex gap-2">
          <Button variant="secondary" className="gap-2"><Plus className="w-4 h-4" />Project</Button>
          <Button variant="secondary" className="gap-2"><CheckSquare className="w-4 h-4" />Task</Button>
          <Button variant="secondary" className="gap-2"><Lightbulb className="w-4 h-4" />Idea</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Total Projects" value={projects.length.toString()} />
        <StatCard label="Active / On Hold" value={`${activeProjects.length} / ${onHoldProjects.length}`} />
        <StatCard label="Completed" value={completedProjects.toString()} />
        <StatCard label="Open Tasks" value={openTasks.length.toString()} />
        <StatCard label="Overdue Tasks" value={overdueTasks.length.toString()} />
        <StatCard label="Recent Activity" value={activities.length.toString()} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Current Development Focus</h3>
          <div className="space-y-4">
            {activeProjects.length > 0 ? activeProjects.map(p => (
              <Card key={p.id} className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{p.name}</h4>
                  <Badge>{p.status}</Badge>
                </div>
                <div className="text-sm text-slate-600 mb-4">{p.currentFocus || 'No specific focus defined'}</div>
                <div className="text-xs font-medium text-indigo-600 mb-2">Next: {p.nextAction || 'None'}</div>
                <ProgressBar progress={p.progress} />
              </Card>
            )) : <p className="text-sm text-slate-500">No active development.</p>}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Upcoming Milestones</h3>
          <div className="space-y-2">
            {milestones.length > 0 ? milestones.map(m => (
              <Card key={m.id} className="p-4 flex justify-between items-center">
                <div>
                  <div className="font-medium text-sm">{m.title}</div>
                  <div className="text-xs text-slate-500">{format(parseISO(m.dueDate), 'MMM d, yyyy')}</div>
                </div>
                <Badge variant={isPast(parseISO(m.dueDate)) ? 'danger' : 'outline'}>{m.status}</Badge>
              </Card>
            )) : <p className="text-sm text-slate-500">No upcoming milestones.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
