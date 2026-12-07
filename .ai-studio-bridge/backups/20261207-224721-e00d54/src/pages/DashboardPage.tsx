import { useAppStore } from '../store/app-store';
import { StatCard } from '../components/ui/stat-card';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
  const { projects, tasks, sessions } = useAppStore();
  const navigate = useNavigate();

  const activeProjects = projects.filter(p => p.status === 'in_progress');
  const openTasks = tasks.filter(t => t.status !== 'completed');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Total Projects" value={projects.length} />
        <StatCard label="Active Projects" value={activeProjects.length} />
        <StatCard label="Open Tasks" value={openTasks.length} />
        <StatCard label="Sessions Recorded" value={sessions.length} />
      </div>

      {projects.length === 0 && (
        <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
          <h3 className="text-lg font-medium text-slate-900">No data found</h3>
          <p className="text-slate-500 mt-1">Create your first project or sync from GitHub to get started.</p>
        </div>
      )}

      {/* ... Dashboard Sections ... */}
    </div>
  );
}
