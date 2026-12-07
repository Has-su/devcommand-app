import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/app-store';
import { useState } from 'react';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';

const TABS = ['Overview', 'Tasks', 'Roadmap', 'Features', 'Notes', 'Resources', 'Changelog'];

export function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = useAppStore(state => state.projects.find(p => p.id === projectId));
  const [activeTab, setActiveTab] = useState('Overview');

  if (!project) return <div className="p-8">Project not found</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/projects')}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <Badge>{project.status}</Badge>
      </div>

      <div className="flex border-b border-border">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Description</h3>
                <p className="text-slate-700">{project.description}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Current Focus</h3>
                <p className="text-slate-900">{project.currentFocus || 'No focus defined'}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Next Action</h3>
                <p className="text-slate-900 font-medium">{project.nextAction || 'None'}</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Manual Progress</h3>
              <div className="mb-2 text-2xl font-bold">{project.progress}%</div>
              <ProgressBar progress={project.progress} />
            </div>
          </div>
        )}

        {activeTab !== 'Overview' && (
          <div className="text-center py-20 text-slate-500">
            {activeTab} tab implementation coming soon.
          </div>
        )}
      </div>
    </div>
  );
}
