import { useState } from 'react';
import { useAppStore } from '../../store/app-store';
import { Cloud, CloudUpload, AlertTriangle, RefreshCw, AlertCircle } from 'lucide-react';
import { ConflictModal } from './ConflictModal';

export function SyncIndicator() {
  const { syncStatus, performSync } = useAppStore();
  const [isConflictOpen, setIsConflictOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-4 left-4 z-50">
        <button 
          onClick={() => syncStatus === 'conflict' ? setIsConflictOpen(true) : performSync()}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm transition-all
            ${syncStatus === 'synced' ? 'bg-green-50 text-green-700 border-green-200' : ''}
            ${syncStatus === 'unsaved' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
            ${syncStatus === 'saving' ? 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse' : ''}
            ${syncStatus === 'error' ? 'bg-red-50 text-red-700 border-red-200' : ''}
            ${syncStatus === 'conflict' ? 'bg-red-100 text-red-800 border-red-300 animate-bounce' : ''}
          `}
        >
          {syncStatus === 'synced' && <Cloud className="w-3 h-3" />}
          {syncStatus === 'saving' && <RefreshCw className="w-3 h-3 animate-spin" />}
          {syncStatus === 'unsaved' && <CloudUpload className="w-3 h-3" />}
          {syncStatus === 'error' && <AlertTriangle className="w-3 h-3" />}
          {syncStatus === 'conflict' && <AlertCircle className="w-3 h-3" />}
          
          {syncStatus === 'synced' ? 'Synced' : 
           syncStatus === 'saving' ? 'Saving...' : 
           syncStatus === 'conflict' ? 'Conflict!' : 'Sync Now'}
        </button>
      </div>
      <ConflictModal isOpen={isConflictOpen} onClose={() => setIsConflictOpen(false)} />
    </>
  );
}
