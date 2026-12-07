import { PageHeader } from '../components/ui/page-header';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { Button } from '../components/ui/button';
import { useAppStore } from '../store/app-store';

export function ProjectsPage() {
  const { projects } = useAppStore();

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Projects" 
        action={<Button>New Project</Button>} 
      />
      
      {projects.length === 0 ? (
        <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
          <h3 className="text-lg font-medium text-slate-900">No projects yet</h3>
          <p className="text-slate-500 mt-1 mb-4">Create your first project to get started.</p>
          <Button variant="secondary">Create Project</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {projects.map((project) => (
            <Card key={project.id} className="p-6 flex items-center justify-between hover:border-indigo-200 transition-colors">
              <div className="flex-1 mr-6">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-slate-900">{project.name}</h3>
                  <Badge>{project.status}</Badge>
                </div>
                <p className="text-sm text-slate-600 mb-3">{project.description}</p>
                <div className="flex items-center gap-4">
                  <div className="w-32">
                    <ProgressBar progress={project.progress} />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{project.progress}% Complete</span>
                </div>
              </div>
              <Button variant="secondary">Open</Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
