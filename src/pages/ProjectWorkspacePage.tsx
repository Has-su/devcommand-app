import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/app-store';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { TasksTab } from '../components/workspace/TasksTab';
import { RoadmapTab } from '../components/workspace/RoadmapTab';
import { FeaturesTab } from '../components/workspace/FeaturesTab';
import { NotesTab } from '../components/workspace/NotesTab';
import { ResourcesTab } from '../components/workspace/ResourcesTab';
import { ChangelogTab } from '../components/workspace/ChangelogTab';
import { SessionForm } from '../components/workspace/SessionForm';
import { Modal } from '../components/ui/modal';

export function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, sessions, addSession } = useAppStore();
  const project = projects.find(p => p.id === projectId);
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);

  if (!project || !projectId) return <div className="p-8">Project not found</div>;

  const latestSession = sessions
    .filter(s => s.projectId === projectId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/projects')}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <Badge>{project.status}</Badge>
      </div>

      <div className="flex border-b border-border overflow-x-auto">
        {['Overview', 'Tasks', 'Roadmap', 'Features', 'Notes', 'Resources', 'Changelog'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'Overview' ? (
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-lg border border-border">
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Latest Session</h3>
                {latestSession ? (
                  <div>
                    <p className="font-medium text-sm">{latestSession.accomplishments}</p>
                    <p className="text-xs text-slate-500 mt-2">Next: {latestSession.nextAction}</p>
                  </div>
                ) : <p className="text-sm text-slate-500 italic">No journal entries yet.</p>}
                <Button variant="secondary" className="mt-4" onClick={() => setIsSessionModalOpen(true)}>Log Session</Button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Manual Progress</h3>
              <div className="mb-2 text-2xl font-bold">{project.progress}%</div>
              <ProgressBar progress={project.progress} />
            </div>
          </div>
        ) : (
          {
            'Tasks': <TasksTab projectId={projectId} />,
            'Roadmap': <RoadmapTab projectId={projectId} />,
            'Features': <FeaturesTab projectId={projectId} />,
            'Notes': <NotesTab projectId={projectId} />,
            'Resources': <ResourcesTab projectId={projectId} />,
            'Changelog': <ChangelogTab projectId={projectId} />
          }[activeTab]
        )}
      </div>

      <Modal isOpen={isSessionModalOpen} onClose={() => setIsSessionModalOpen(false)} title="Log Development Session">
        <SessionForm 
          projectId={projectId} 
          onClose={() => setIsSessionModalOpen(false)} 
          onSave={(data) => {
            addSession({ ...data, id: crypto.randomUUID(), projectId, createdAt: new Date().toISOString() });
            setIsSessionModalOpen(false);
          }} 
        />
      </Modal>
    </div>
  );
}
