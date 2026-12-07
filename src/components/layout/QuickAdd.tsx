import { Modal } from '../ui/modal';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

export function QuickAdd({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const navigate = useNavigate();

  const actions = [
    { label: 'New Project', path: '/projects' },
    { label: 'New Task', path: '/tasks' },
    { label: 'New Idea', path: '/ideas' },
    { label: 'New Note', path: '/notes' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quick Add">
      <div className="grid grid-cols-2 gap-4">
        {actions.map(a => (
          <Button key={a.label} variant="secondary" onClick={() => { navigate(a.path); onClose(); }}>
            {a.label}
          </Button>
        ))}
      </div>
    </Modal>
  );
}
