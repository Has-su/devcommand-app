import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { Modal } from '../components/ui/modal';
import { ProjectForm } from '../components/projects/ProjectForm';
import { DeleteConfirmation } from '../components/projects/DeleteConfirmation';
import { Project } from '../types';

export function ProjectsPage() {
  const { projects, addProject, updateProject, deleteProject, tasks } = useAppStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const handleDelete = () => {
    if (deleteId) {
      deleteProject(deleteId);
      setDeleteId(null);
    }
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) && p.status !== 'archived'
  );

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Projects" 
        action={<Button onClick={() => setIsFormOpen(true)}>New Project</Button>} 
      />

      <input 
        className="mb-6 w-full p-3 border border-border rounded-lg"
        placeholder="Search projects..."
        onChange={e => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 gap-4">
        {filteredProjects.map(project => (
          <Card key={project.id} className="p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{project.name}</h3>
              <p className="text-sm text-slate-600 mb-2">{project.description}</p>
              <div className="flex gap-2">
                <Badge variant="outline">{project.status}</Badge>
                <Badge variant="outline">{project.priority}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32"><ProgressBar progress={project.progress} /></div>
              <Button variant="secondary" onClick={() => setDeleteId(project.id)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Create Project">
        <ProjectForm 
          onSubmit={(data) => {
            addProject({ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
            setIsFormOpen(false);
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      {deleteId && (
        <DeleteConfirmation
          isOpen={!!deleteId}
          projectName={projects.find(p => p.id === deleteId)?.name || ''}
          relatedTaskCount={tasks.filter(t => t.projectId === deleteId).length}
          onConfirm={handleDelete}
          onClose={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
