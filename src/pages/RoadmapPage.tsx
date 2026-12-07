import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { MilestoneForm } from '../components/roadmap/MilestoneForm';
import { MilestoneList } from '../components/roadmap/MilestoneList';
import { Select } from '../components/ui/select';

export function RoadmapPage() {
  const { milestones, projects } = useAppStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredMilestones = milestones.filter(m => 
    (projectFilter === 'all' || m.projectId === projectFilter) &&
    (statusFilter === 'all' || m.status === statusFilter)
  ).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <PageHeader title="Roadmap" />
        <Button onClick={() => setIsFormOpen(true)}>Add Milestone</Button>
      </div>

      <div className="flex gap-4 p-4 bg-white border border-border rounded-lg">
        <div className="w-48">
          <Select 
            value={projectFilter} 
            onChange={setProjectFilter} 
            options={[{label: 'All Projects', value: 'all'}, ...projects.map(p => ({label: p.name, value: p.id}))]} 
          />
        </div>
        <div className="w-48">
          <Select 
            value={statusFilter} 
            onChange={setStatusFilter} 
            options={[{label: 'All Statuses', value: 'all'}, {label: 'Upcoming', value: 'upcoming'}, {label: 'In Progress', value: 'in_progress'}, {label: 'Completed', value: 'completed'}, {label: 'Delayed', value: 'delayed'}]} 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <MilestoneList milestones={filteredMilestones} />
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Add Milestone">
        <MilestoneForm onClose={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
