import React, { useState } from 'react';
import { Bell, Search, LogOut, Menu, X, Droplet, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User;
  onLogout: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onLogout,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const mockAlerts = [
    { id: 1, text: 'Oxygenation levels critical deviation at Puno Sec 4', time: '10m ago', urgent: true },
    { id: 2, text: 'Report status change: Sediment Analysis Approved', time: '2h ago', urgent: false },
    { id: 3, text: 'Scheduled automated satellite grid sync finished', time: '1d ago', urgent: false },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-4 md:px-8">
      {/* Brand / Title Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex lg:hidden bg-[--color-brand-primary-container] h-8 w-8 rounded-lg items-center justify-center text-white">
            <Droplet className="h-4 w-4 text-sky-300 fill-sky-300/30" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-md md:text-lg block lg:hidden">Titicaca CleanTech</span>
            <span className="hidden lg:block font-bold text-slate-900 text-lg">Researcher Portal</span>
          </div>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 w-80 focus-within:border-teal-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-100 transition-all">
        <Search className="h-4 w-4 text-slate-400 mr-2" />
        <input
          type="text"
          placeholder="Search reports or lake sectors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent border-0 p-0 text-sm focus:ring-0 w-full text-slate-800 placeholder-slate-400"
        />
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-all relative"
            aria-label="View notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-1 border-white animate-pulse"></span>
          </button>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-slate-900 text-sm">System Alerts</span>
                <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-full uppercase">3 New</span>
              </div>
              <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto">
                {mockAlerts.map((alert) => (
                  <div key={alert.id} className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors border border-slate-50 flex items-start gap-2.5">
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${alert.urgent ? 'bg-error' : 'bg-primary'}`}></span>
                    <div className="space-y-1">
                      <p className="text-xs text-slate-700 font-medium leading-normal">{alert.text}</p>
                      <span className="text-[10px] text-slate-400 font-semibold">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Status Card */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="hidden sm:flex flex-col text-right">
            <span className="font-bold text-slate-900 text-sm">{currentUser.name}</span>
            <span className="text-slate-500 text-[10px] font-semibold truncate leading-none mt-1">{currentUser.email}</span>
          </div>
          <div className="h-10 w-10 rounded-full overflow-hidden border border-slate-200 bg-slate-50 group cursor-pointer relative">
            <img
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150'}
              alt={currentUser.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quick Logout for Mobile view */}
          <button
            onClick={onLogout}
            className="lg:hidden p-2.5 text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
            aria-label="Sign out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
