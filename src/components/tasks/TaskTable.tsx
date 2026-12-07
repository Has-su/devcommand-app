import { Task } from '../../types';
import { Badge } from '../ui/badge';
import { useAppStore } from '../../store/app-store';
import { Table, THead, Th, Td } from '../ui/table';
import { Button } from '../ui/button';

export function TaskTable({ tasks }: { tasks: Task[] }) {
  const { projects, deleteTask } = useAppStore();
  
  return (
    <Table>
      <THead>
        <tr>
          <Th>Task</Th>
          <Th>Project</Th>
          <Th>Status</Th>
          <Th>Priority</Th>
          <Th>Actions</Th>
        </tr>
      </THead>
      <tbody>
        {tasks.map(t => (
          <tr key={t.id} className="hover:bg-slate-50/50">
            <Td className="font-medium text-slate-900">{t.title}</Td>
            <Td className="text-slate-600">{projects.find(p => p.id === t.projectId)?.name}</Td>
            <Td><Badge variant="outline">{t.status}</Badge></Td>
            <Td><Badge>{t.priority}</Badge></Td>
            <Td>
              <Button variant="ghost" className="text-red-600" onClick={() => deleteTask(t.id)}>Delete</Button>
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
