import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Map, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  Droplet 
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  currentUser: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentUser, 
  onLogout,
  activeTab,
  setActiveTab 
}) => {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', name: 'Analytics & Trends', icon: BarChart3 },
    { id: 'reports', name: 'Sectors & Reports', icon: FileText },
    { id: 'map', name: 'Lake Station Map', icon: Map },
  ];

  return (
    <aside className="hidden lg:flex lg:col-span-3 flex-col gap-6" id="sidebar-navigation">
      {/* Brand Section */}
      <div className="bg-white p-5 rounded-2xl border border-[--color-brand-outline-variant] flex items-center gap-3">
        <div className="bg-[--color-brand-primary-container] h-10 w-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm">
          <Droplet className="h-5 w-5 text-sky-300 fill-sky-300/30" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 tracking-tight text-md">Titicaca CleanTech</h1>
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Research Portal</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white p-2 rounded-2xl flex flex-col gap-1 border border-[--color-brand-outline-variant] shadow-sm">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 text-left ${
                isActive
                  ? 'bg-[--color-brand-primary] text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-sky-300' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </button>
          );
        })}
        <hr className="border-slate-100 my-2" />
        <button
          id="nav-item-settings"
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 text-left ${
            activeTab === 'settings'
              ? 'bg-[--color-brand-primary] text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Settings className={`h-5 w-5 ${activeTab === 'settings' ? 'text-sky-300' : 'text-slate-400'}`} />
          <span>System Config</span>
        </button>
      </nav>

      {/* Profile & Live Status Section */}
      <div className="bg-white p-5 rounded-2xl border border-[--color-brand-outline-variant] flex flex-col gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full overflow-hidden border border-slate-200 bg-slate-50 shrink-0">
            <img 
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'} 
              alt={currentUser.name} 
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-bold text-slate-900 text-sm truncate">{currentUser.name}</h4>
            <p className="text-slate-500 text-xs truncate">{currentUser.role || 'Guest Researcher'}</p>
          </div>
        </div>

        {/* Live System Stats Indicator */}
        <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100/70 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <span className="text-teal-900 font-semibold text-xs">Simulated RLS Active</span>
          </div>
          <p className="text-[10px] text-teal-700/80 leading-relaxed font-medium">
            Filtering data for {currentUser.email}
          </p>
        </div>

        {/* Logout Button */}
        <button 
          id="btn-logout"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 hover:text-rose-800 transition-all font-bold text-xs shadow-sm bg-white"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
