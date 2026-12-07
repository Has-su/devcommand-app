import { useAppStore } from '../store/app-store';
import { useEffect } from 'react';
import { MOCK_PROJECTS } from '../data/mock-data';

export function DashboardPage() {
  const { projects, setProjects } = useAppStore();

  useEffect(() => {
    // Initial mock data load
    setProjects(MOCK_PROJECTS);
  }, [setProjects]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-card rounded-xl border border-border">
          <h3 className="text-sm font-medium text-text-secondary">Active Projects</h3>
          <p className="text-3xl font-bold mt-2">{projects.length}</p>
        </div>
        <div className="p-6 bg-card rounded-xl border border-border">
          <h3 className="text-sm font-medium text-text-secondary">System Status</h3>
          <p className="text-3xl font-bold mt-2 text-status-success">Synced</p>
        </div>
      </div>
    </div>
  );
}
