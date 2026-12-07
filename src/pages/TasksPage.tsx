import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskTable } from '../components/tasks/TaskTable';
import { KanbanBoard } from '../components/tasks/KanbanBoard';

export function TasksPage() {
  const { tasks } = useAppStore();
  const [view, setView] = useState<'table' | 'kanban' | 'priorities'>('table');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredTasks = view === 'priorities' 
    ? tasks.filter(t => t.priority === 'high' || t.priority === 'critical')
    : tasks;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="Tasks" />
        <Button onClick={() => setIsFormOpen(true)}>New Task</Button>
      </div>

      <div className="flex gap-2 mb-6">
        <Button variant={view === 'table' ? 'primary' : 'secondary'} onClick={() => setView('table')}>Table</Button>
        <Button variant={view === 'kanban' ? 'primary' : 'secondary'} onClick={() => setView('kanban')}>Kanban</Button>
        <Button variant={view === 'priorities' ? 'primary' : 'secondary'} onClick={() => setView('priorities')}>Priorities</Button>
      </div>

      <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
        {view === 'table' && <TaskTable tasks={filteredTasks} />}
        {view === 'kanban' && <KanbanBoard tasks={filteredTasks} />}
        {view === 'priorities' && <TaskTable tasks={filteredTasks} />}
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Create Task">
        <TaskForm onClose={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
