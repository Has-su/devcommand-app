import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Menu } from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';

export function Layout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden ${isMobileOpen ? 'block' : 'hidden'}`}>
        <div className="absolute inset-0 bg-slate-900/20" onClick={() => setIsMobileOpen(false)} />
        <div className="relative w-64 h-full bg-white">
          <Sidebar />
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center p-4 bg-white border-b border-border">
          <button onClick={() => setIsMobileOpen(true)} className="p-2 -ml-2"><Menu /></button>
        </div>
        <TopBar />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
