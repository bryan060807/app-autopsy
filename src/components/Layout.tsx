import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Activity, FolderHeart, LayoutDashboard, PlusCircle, Settings, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-neutral-800 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-neutral-950 flex flex-col shrink-0 hidden md:flex print:hidden">
        <div className="p-6 flex items-center gap-3 border-b border-neutral-800/60">
          <ShieldAlert className="w-6 h-6 text-indigo-400" />
          <span className="font-bold tracking-tight text-lg text-white">AppAutopsy</span>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-1">
          <NavItem to="/" icon={<LayoutDashboard className="w-4 h-4" />}>Dashboard</NavItem>
          <NavItem to="/new" icon={<PlusCircle className="w-4 h-4" />}>New Review</NavItem>
          <NavItem to="/saved" icon={<FolderHeart className="w-4 h-4" />}>Saved Reviews</NavItem>
        </nav>

        <div className="p-4 border-t border-neutral-800">
          <NavItem to="/settings" icon={<Settings className="w-4 h-4" />}>Settings</NavItem>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0a0a0a]">
        <div className="h-16 border-b border-neutral-800/60 flex items-center px-6 md:hidden print:hidden">
           <ShieldAlert className="w-5 h-5 text-indigo-400 mr-2" />
           <span className="font-bold tracking-tight text-white">AppAutopsy</span>
        </div>
        <div className="flex-1 overflow-auto p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
          isActive 
            ? "bg-neutral-800/80 text-white" 
            : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/40"
        )
      }
    >
      {icon}
      {children}
    </NavLink>
  );
}
