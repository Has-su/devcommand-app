import { Modal } from '../ui/modal';
import { Button } from '../ui/button';
import { useAppStore } from '../../store/app-store';

export function ConflictModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { forcePushToGitHub, pullFromGitHub } = useAppStore();

  const handleForcePush = async () => {
    await forcePushToGitHub();
    onClose();
  };

  const handlePullRemote = async () => {
    await pullFromGitHub();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Synchronization Conflict">
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          The remote data in your private GitHub repository differs from your last known
          sync state. How would you like to resolve this?
        </p>
        <div className="flex flex-col gap-2">
          <Button variant="danger" onClick={handleForcePush}>
            Force Push (Overwrite Remote with Local)
          </Button>
          <Button variant="secondary" onClick={handlePullRemote}>
            Pull Remote (Replace Local with Remote)
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}
