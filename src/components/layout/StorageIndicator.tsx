import { useEffect, useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';

export function StorageIndicator() {
  const [status, setStatus] = useState<'saved' | 'saving'>('saved');

  // Simple visual feedback for persistence
  useEffect(() => {
    const handler = () => {
      setStatus('saving');
      setTimeout(() => setStatus('saved'), 500);
    };
    window.addEventListener('storage-change', handler);
    return () => window.removeEventListener('storage-change', handler);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-white p-2 rounded-full border border-border shadow-sm">
      {status === 'saved' ? 
        <Save className="w-4 h-4 text-green-600" /> : 
        <AlertCircle className="w-4 h-4 text-amber-500 animate-pulse" />
      }
    </div>
  );
}
