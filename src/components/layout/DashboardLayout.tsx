import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, ArrowLeftRight, CheckSquare, AlertTriangle, Users, CreditCard, BarChart2, Bell, Settings, HelpCircle, UserCircle, Landmark, Search, Menu, X
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Badge } from '@/src/components/ui/badge';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Ledger', href: '/ledger', icon: BookOpen },
    { name: 'Operations', isHeader: true },
    { name: 'Transactions', href: '/transactions', icon: ArrowLeftRight },
    { name: 'Settlements', href: '/settlements', icon: CheckSquare },
    { name: 'Disputes', href: '/disputes', icon: AlertTriangle, badge: '2' },
    { name: 'Network', isHeader: true },
    { name: 'Agents', href: '/agents', icon: Users },
    { name: 'Terminals', href: '/terminals', icon: CreditCard },
    { name: 'Insights', isHeader: true },
    { name: 'Reports', href: '/reports', icon: BarChart2 },
    { name: 'System', isHeader: true },
    { name: 'Notifications', href: '/notifications', icon: Bell, badge: '5' },
    { name: 'Webhooks', href: '/settings/webhook', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#050505] border-r border-white/10 flex flex-col transition-transform duration-300 md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 shrink-0 px-6 border-b border-white/10 text-white">
          <div className="flex items-center gap-3">
            <Landmark className="h-6 w-6 text-indigo-500" />
            <span className="text-[12px] font-black uppercase tracking-[0.3em] mt-1">POS Ledger</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-white/50 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pt-5 pb-4">
          <nav className="mt-2 px-4 space-y-1">
            {navigation.map((item, index) => {
              if (item.isHeader) {
                return (
                  <div key={index} className="pt-8 pb-3 text-[9px] uppercase tracking-[0.3em] font-bold text-white/30">
                    {item.name}
                  </div>
                );
              }
              const isActive = location.pathname.startsWith(item.href as string);
              return (
                <NavLink
                  key={item.name}
                  to={item.href!}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    isActive ? 'bg-white/5 text-indigo-400 border-l border-indigo-500' : 'text-white/50 border-l border-transparent hover:bg-white/5 hover:text-white',
                    'group flex items-center px-4 py-3 text-xs tracking-wider uppercase font-bold transition-all'
                  )}
                >
                  <item.icon
                    className={cn(
                      isActive ? 'text-indigo-400' : 'text-white/40 group-hover:text-white',
                      'flex-shrink-0 mr-4 h-4 w-4'
                    )}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.name}</span>
                  {item.badge && (
                    <Badge variant="default" className="ml-auto">{item.badge}</Badge>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
        <div className="shrink-0 flex flex-col border-t border-white/10 p-4 space-y-2">
          <NavLink to="/help" onClick={() => setSidebarOpen(false)} className="group flex items-center px-4 py-3 text-[10px] tracking-[0.1em] uppercase font-bold text-white/50 hover:bg-white/5 hover:text-white transition-all">
            <HelpCircle className="text-white/40 group-hover:text-white mr-4 h-4 w-4" />
            Help & Docs
          </NavLink>
          <NavLink to="/settings/profile" onClick={() => setSidebarOpen(false)} className="group flex items-center px-4 py-3 text-[10px] tracking-[0.1em] uppercase font-bold text-white/50 hover:bg-white/5 hover:text-white transition-all">
            <UserCircle className="text-white/40 group-hover:text-white mr-4 h-4 w-4" />
            Profile
          </NavLink>
        </div>
      </div>

      {/* Sidebar for Desktop */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-transparent border-r border-white/10">
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center h-16 shrink-0 px-6 border-b border-white/10 text-white gap-3">
            <Landmark className="h-6 w-6 text-indigo-500" />
            <span className="text-[12px] font-black uppercase tracking-[0.3em] mt-1">POS Ledger</span>
          </div>
          <div className="flex-1 overflow-y-auto pt-5 pb-4">
            <nav className="mt-2 px-4 space-y-1">
              {navigation.map((item, index) => {
                if (item.isHeader) {
                  return (
                    <div key={index} className="pt-8 pb-3 text-[9px] uppercase tracking-[0.3em] font-bold text-white/30">
                      {item.name}
                    </div>
                  );
                }
                const isActive = location.pathname.startsWith(item.href as string);
                return (
                  <NavLink
                    key={item.name}
                    to={item.href!}
                    className={cn(
                      isActive ? 'bg-white/5 text-indigo-400 border-l border-indigo-500' : 'text-white/50 border-l border-transparent hover:bg-white/5 hover:text-white',
                      'group flex items-center px-4 py-3 text-xs tracking-wider uppercase font-bold transition-all'
                    )}
                  >
                    <item.icon
                      className={cn(
                        isActive ? 'text-indigo-400' : 'text-white/40 group-hover:text-white',
                        'flex-shrink-0 mr-4 h-4 w-4'
                      )}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.name}</span>
                    {item.badge && (
                      <Badge variant="default" className="ml-auto">{item.badge}</Badge>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
          <div className="shrink-0 flex flex-col border-t border-white/10 p-4 space-y-2">
            <NavLink to="/help" className="group flex items-center px-4 py-3 text-[10px] tracking-[0.1em] uppercase font-bold text-white/50 hover:bg-white/5 hover:text-white transition-all">
              <HelpCircle className="text-white/40 group-hover:text-white mr-4 h-4 w-4" />
              Help & Docs
            </NavLink>
            <NavLink to="/settings/profile" className="group flex items-center px-4 py-3 text-[10px] tracking-[0.1em] uppercase font-bold text-white/50 hover:bg-white/5 hover:text-white transition-all">
              <UserCircle className="text-white/40 group-hover:text-white mr-4 h-4 w-4" />
              Profile
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1 w-full min-w-0">
        {/* Topbar */}
        <div className="sticky top-0 z-30 shrink-0 flex h-16 bg-[#050505]/80 backdrop-blur-md border-b border-white/10">
          <button
            type="button"
            className="px-4 border-r border-white/10 text-white/50 focus:outline-none hover:bg-white/5 focus:text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="flex-1 px-4 sm:px-6 flex justify-between">
            <div className="flex-1 flex items-center">
              <div className="w-full max-w-lg lg:max-w-xs relative hidden sm:block">
                <label htmlFor="search" className="sr-only">Search</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                    <Search className="h-4 w-4 text-white/40" aria-hidden="true" />
                  </div>
                  <input
                    id="search"
                    name="search"
                    className="block w-full bg-transparent border border-white/10 py-2 pl-10 pr-3 text-xs placeholder-white/30 text-white focus:outline-none focus:border-indigo-500 font-mono transition-colors"
                    placeholder="QUERY RRN, REF..."
                    type="search"
                  />
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center space-x-4 sm:space-x-6">
              <button
                type="button"
                className="text-white/40 hover:text-white transition-colors relative"
              >
                <span className="sr-only">View notifications</span>
                <Bell className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 block w-2 h-2 bg-indigo-500 rounded-none border border-[#050505]"></span>
              </button>

              <div className="flex items-center space-x-3 sm:border-l sm:border-white/10 sm:pl-6">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center text-indigo-400 font-bold text-[10px] tracking-widest uppercase">
                    AO
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <div className="text-[10px] font-black tracking-widest uppercase text-white">Ade POS Solutions</div>
                    <div className="text-[9px] font-mono tracking-widest text-white/40 uppercase">Owner</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 md:p-12 shrink-0 overflow-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
