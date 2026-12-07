import { Search, Bell, Plus, User } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8 sticky top-0 z-20">
      <div className="text-sm font-medium text-slate-500">
        Personal Workspace
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <div className="h-6 w-px bg-border mx-1" />
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Quick Add
        </button>
        <button className="ml-2 p-1 border border-border rounded-full hover:bg-slate-50">
          <User className="w-5 h-5 text-slate-600" />
        </button>
      </div>
    </header>
  );
}
