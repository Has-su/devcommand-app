import { StatCard } from '../components/ui/stat-card';
import { PageHeader } from '../components/ui/page-header';

export function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader title="Dashboard" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Active Projects" value="4" subtext="2 in development" />
        <StatCard label="Open Tasks" value="12" subtext="3 overdue" />
        <StatCard label="Next Milestone" value="Dec 15" subtext="Project Alpha Launch" />
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
          <p className="text-slate-500 text-sm">No recent activity recorded.</p>
        </div>
      </div>
    </div>
  );
}
