import React from 'react';
import { WaterReport, User } from '../types';
import { BarChart3, Image, Hourglass, Shield, Mail } from 'lucide-react';

interface StatsDashboardProps {
  reports: WaterReport[];
  currentUser: User;
}

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ reports, currentUser }) => {
  const totalCount = reports.length;
  const withMediaCount = reports.filter(r => r.imageUrl).length;
  const pendingCount = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="flex flex-col gap-4" id="stats-summary-dashboard">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <h3 className="text-slate-900 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Lake Titicaca Environmental Registry Control</span>
        </h3>
        <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 uppercase tracking-wider">
          Telemetry Live Feed
        </span>
      </div>
      
      {/* 4-Column Professional Summary Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="stats-dashboard-grid">
        
        {/* Total Reports */}
        <div 
          id="stat-total"
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:scale-[1.01] hover:shadow-md hover:border-emerald-500/20 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Total Reports</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0 shadow-sm">
              <BarChart3 className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none block">
              {totalCount}
            </span>
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Registered Stations</p>
          </div>
        </div>

        {/* Reports with Images */}
        <div 
          id="stat-media"
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:scale-[1.01] hover:shadow-md hover:border-sky-500/20 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest leading-none font-sans">Reports with Images</span>
            <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 shrink-0 shadow-sm">
              <Image className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none block">
              {withMediaCount}
            </span>
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Visual Evidence Attached</p>
          </div>
        </div>

        {/* Pending Reports */}
        <div 
          id="stat-pending"
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:scale-[1.01] hover:shadow-md hover:border-amber-500/20 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Pending Reports</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 shrink-0 shadow-sm">
              <Hourglass className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none block">
              {pendingCount}
            </span>
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Awaiting Audit Sign-off</p>
          </div>
        </div>

        {/* Current User */}
        <div 
          id="stat-user"
          className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-850 shadow-sm flex flex-col justify-between hover:scale-[1.01] hover:shadow-md transition-all duration-300 col-span-2 lg:col-span-1"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Current Observer</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/25 text-emerald-400 shrink-0 shadow-sm">
              <Shield className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="text-xs font-black text-white tracking-tight block truncate leading-tight">
              {currentUser.name}
            </span>
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <Mail className="h-2.5 w-2.5 shrink-0 text-emerald-400" />
              <span className="truncate">{currentUser.email}</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
