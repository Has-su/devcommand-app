import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ProgressBar } from '../components/ui/progress-bar';
import { Modal } from '../components/ui/modal';
import { ProjectForm } from '../components/projects/ProjectForm';
import { Table, THead, Th, Td } from '../components/ui/table';
import { useNavigate } from 'react-router-dom';

export function ProjectsPage() {
  const { projects, addProject } = useAppStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Projects" 
        action={<Button onClick={() => setIsFormOpen(true)}>New Project</Button>} 
      />
      
      <Table>
        <THead>
          <tr>
            <Th>Project</Th>
            <Th>Status</Th>
            <Th>Priority</Th>
            <Th>Progress</Th>
            <Th>Actions</Th>
          </tr>
        </THead>
        <tbody>
          {projects.map(p => (
            <tr key={p.id} className="hover:bg-slate-50/50">
              <Td>
                <div className="font-medium text-slate-900">{p.name}</div>
                <div className="text-xs text-slate-500 truncate max-w-[200px]">{p.description}</div>
              </Td>
              <Td><Badge variant="outline">{p.status}</Badge></Td>
              <Td><Badge variant="outline">{p.priority}</Badge></Td>
              <Td className="w-48"><ProgressBar progress={p.progress} /></Td>
              <Td>
                <Button variant="ghost" onClick={() => navigate(`/projects/${p.id}`)}>Open</Button>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Create Project">
        <ProjectForm 
          onSubmit={(data) => {
            addProject({ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
            setIsFormOpen(false);
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
}
