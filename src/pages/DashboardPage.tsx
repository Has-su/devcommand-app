import { useAppStore } from '../store/app-store';
import { StatCard } from '../components/ui/stat-card';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
  const { projects, tasks, milestones, sessions } = useAppStore();
  const navigate = useNavigate();

  const activeProjects = projects.filter((p) => p.status === 'in_progress');
  const openTasks = tasks.filter((t) => t.status !== 'completed');
  const upcomingMilestones = milestones.filter(
    (m) => m.status === 'upcoming' || m.status === 'in_progress'
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Total Projects" value={projects.length} />
        <StatCard label="Active Projects" value={activeProjects.length} />
        <StatCard label="Open Tasks" value={openTasks.length} />
        <StatCard label="Upcoming Milestones" value={upcomingMilestones.length} />
      </div>

      {projects.length === 0 ? (
        <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-xl bg-white">
          <h3 className="text-lg font-medium text-slate-900">No projects yet</h3>
          <p className="text-slate-500 mt-1">
            Create your first project or import a backup in Settings to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Current Development Focus
            </h3>
            <div className="space-y-4">
              {activeProjects.length > 0 ? (
                activeProjects.map((p) => (
                  <Card
                    key={p.id}
                    className="p-5 cursor-pointer hover:border-indigo-200 transition-colors"
                  >
                    <div
                      onClick={() => navigate(`/projects/${p.id}`)}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-slate-900">{p.name}</h4>
                        <Badge variant="outline">{p.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600">
                        {p.currentFocus || 'Define current focus'}
                      </p>
                      <div className="text-xs font-medium text-indigo-600">
                        Next Action: {p.nextAction || 'None'}
                      </div>
                      <div className="pt-1">
                        <ProgressBar progress={p.progress} />
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-sm text-slate-500">No projects currently in progress.</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {sessions.length > 0 ? (
                [...sessions]
                  .slice(-5)
                  .reverse()
                  .map((s) => (
                    <Card key={s.id} className="p-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium text-slate-900">
                          {projects.find((p) => p.id === s.projectId)?.name || 'Project'}
                        </span>
                        <span className="text-slate-500">
                          {format(parseISO(s.date), 'MMM d')}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1 truncate">
                        {s.accomplishments}
                      </p>
                    </Card>
                  ))
              ) : (
                <p className="text-sm text-slate-500">No activity recorded.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
