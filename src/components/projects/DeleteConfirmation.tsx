import { Modal } from '../ui/modal';
import { Button } from '../ui/button';

interface Props {
  isOpen: boolean;
  projectName: string;
  relatedTaskCount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteConfirmation({ isOpen, projectName, relatedTaskCount, onConfirm, onClose }: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Project">
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Are you sure you want to delete <strong>{projectName}</strong>? 
          {relatedTaskCount > 0 && ` This will also delete ${relatedTaskCount} associated tasks.`}
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete Permanently</Button>
        </div>
      </div>
    </Modal>
  );
}
