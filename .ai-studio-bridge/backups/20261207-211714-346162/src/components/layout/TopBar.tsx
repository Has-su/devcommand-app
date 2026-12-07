import { Bell, Search, Plus } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-text-secondary">Portfolio</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-background rounded-full transition-colors">
          <Search className="w-5 h-5 text-text-secondary" />
        </button>
        <button className="p-2 hover:bg-background rounded-full transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
        </button>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
          <Plus className="w-4 h-4" />
          Quick Add
        </button>
      </div>
    </header>
  );
}
