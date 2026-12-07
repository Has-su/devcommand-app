import { useState } from 'react';
import { useAppStore } from '../../store/app-store';
import { Modal } from '../ui/modal';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export function GlobalSearch({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const { projects, tasks, notes } = useAppStore();
  const navigate = useNavigate();

  const results = [
    ...projects.map(p => ({ type: 'Project', title: p.name, id: p.id, url: `/projects/${p.id}` })),
    ...tasks.map(t => ({ type: 'Task', title: t.title, id: t.id, url: `/tasks` })),
    ...notes.map(n => ({ type: 'Note', title: n.title, id: n.id, url: `/notes` })),
  ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Global Search">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
        <input 
          autoFocus
          className="w-full pl-10 p-3 border border-border rounded-lg"
          placeholder="Search projects, tasks, notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="space-y-1">
        {results.slice(0, 5).map((r, i) => (
          <button 
            key={i} 
            className="w-full text-left p-3 hover:bg-slate-50 rounded-lg text-sm"
            onClick={() => { navigate(r.url); onClose(); }}
          >
            <span className="font-semibold text-indigo-600">[{r.type}]</span> {r.title}
          </button>
        ))}
        {results.length === 0 && <p className="p-4 text-center text-slate-500 text-sm">No results found.</p>}
      </div>
    </Modal>
  );
}
