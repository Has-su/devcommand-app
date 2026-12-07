import { Modal } from '../ui/modal';
import { Button } from '../ui/button';
import { useAppStore } from '../../store/app-store';

export function ConflictModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { setSyncStatus, syncToGitHub } = useAppStore();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Synchronization Conflict">
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          The remote data has changed since your last sync. Overwriting might result in data loss. 
          How would you like to proceed?
        </p>
        <div className="flex flex-col gap-2">
          <Button variant="danger" onClick={() => { syncToGitHub(); onClose(); }}>
            Force Push (Overwrite Remote)
          </Button>
          <Button variant="secondary" onClick={() => { setSyncStatus('synced'); onClose(); }}>
            Pull Remote (Discard Local Changes)
          </Button>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </Modal>
  );
}
