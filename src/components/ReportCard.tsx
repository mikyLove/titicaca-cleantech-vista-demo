import React from 'react';
import { WaterReport } from '../types';
import { MapPin, ArrowRight, Eye, Calendar, Clock, Activity, Waves, Gauge, Compass, Thermometer } from 'lucide-react';

interface ReportCardProps {
  report: WaterReport;
  onViewDetails: (report: WaterReport) => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ report, onViewDetails }) => {
  const isPending = report.status === 'pending';
  const isValidated = report.status === 'validated';

  return (
    <article 
      id={`report-card-${report.id}`}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-[--color-brand-secondary] transition-all duration-300 group flex flex-col md:flex-row overflow-hidden"
    >
      {/* Optional image preview with mock cover */}
      <div className="md:w-52 h-48 md:h-auto bg-slate-50 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 relative overflow-hidden shrink-0">
        {report.imageUrl ? (
          <>
            <img 
              alt={report.title} 
              src={report.imageUrl} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
              <span className="bg-white/95 backdrop-blur-sm p-2 rounded-xl text-slate-800 shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                <Eye className="h-4 w-4" />
              </span>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-sky-500/5 flex flex-col items-center justify-center text-teal-700/40 gap-2 p-4 text-center">
            <span className="p-3 bg-white border border-teal-50 rounded-2xl text-teal-600 shadow-sm">
              <DropletsIcon className="h-5 w-5" />
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Telematic Node</span>
          </div>
        )}
      </div>

      {/* Main text content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex justify-between items-start mb-1 gap-4 flex-wrap sm:flex-nowrap">
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                  {report.sector}
                </span>
                <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs text-slate-400 font-medium">#{report.id}</span>
                <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-100 text-[9px] font-bold text-teal-700 uppercase tracking-wider">
                  RLS simulated
                </span>
              </div>
              <h4 className="font-bold text-md md:text-lg text-slate-900 group-hover:text-[--color-brand-secondary] transition-colors leading-snug line-clamp-1">
                {report.title}
              </h4>
              <div className="flex items-center gap-2 text-slate-500 mt-1">
                <MapPin className="h-3.5 w-3.5 text-[--color-brand-secondary] shrink-0" />
                <span className="text-xs font-semibold text-slate-600">{report.location}</span>
                <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs text-slate-400 font-medium">{report.country}</span>
              </div>
            </div>

            {/* Responsive status badge */}
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 shrink-0 shadow-sm border ${
              isPending 
                ? 'bg-amber-50/70 text-amber-700 border-amber-200' 
                : isValidated 
                ? 'bg-emerald-50/70 text-emerald-700 border-emerald-200'
                : 'bg-rose-50/70 text-rose-700 border-rose-200'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isPending ? 'bg-amber-500 animate-pulse' : isValidated ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className="uppercase tracking-wider">{report.status}</span>
            </span>
          </div>

          <p className="text-slate-600 text-xs md:text-sm leading-relaxed line-clamp-2">
            {report.description}
          </p>

          {/* Scientific Telemetry Panel */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-3 pt-3 pb-1 border-t border-slate-100">
            <div className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors p-2 rounded-xl flex items-center gap-2 border border-slate-50">
              <span className="p-1 bg-red-500/10 text-red-600 rounded-lg shrink-0">
                <Activity className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="text-[8px] uppercase font-bold text-slate-400 block tracking-wider leading-none">pH Level</span>
                <span className="text-xs font-bold text-slate-700">{report.metrics.ph}</span>
              </div>
            </div>

            <div className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors p-2 rounded-xl flex items-center gap-2 border border-slate-50">
              <span className="p-1 bg-emerald-500/10 text-emerald-600 rounded-lg shrink-0">
                <Waves className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="text-[8px] uppercase font-bold text-slate-400 block tracking-wider leading-none">O₂ Dissolved</span>
                <span className="text-xs font-bold text-slate-700">{report.metrics.dissolvedOxygen}<span className="text-[9px] text-slate-400 font-normal">mg/L</span></span>
              </div>
            </div>

            <div className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors p-2 rounded-xl flex items-center gap-2 border border-slate-50">
              <span className="p-1 bg-sky-500/10 text-sky-600 rounded-lg shrink-0">
                <Gauge className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="text-[8px] uppercase font-bold text-slate-400 block tracking-wider leading-none">Salinity</span>
                <span className="text-xs font-bold text-slate-700">{report.metrics.salinity}<span className="text-[9px] text-slate-400 font-normal">g/kg</span></span>
              </div>
            </div>

            <div className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors p-2 rounded-xl flex items-center gap-2 border border-slate-50">
              <span className="p-1 bg-amber-500/10 text-amber-600 rounded-lg shrink-0">
                <Compass className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="text-[8px] uppercase font-bold text-slate-400 block tracking-wider leading-none">Turbidity</span>
                <span className="text-xs font-bold text-slate-700">{report.metrics.turbidity}<span className="text-[9px] text-slate-400 font-normal">NTU</span></span>
              </div>
            </div>

            <div className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors p-2 rounded-xl flex items-center gap-2 border border-slate-50 col-span-2 sm:col-span-1">
              <span className="p-1 bg-orange-500/10 text-orange-600 rounded-lg shrink-0">
                <Thermometer className="h-3.5 w-3.5" />
              </span>
              <div>
                <span className="text-[8px] uppercase font-bold text-slate-400 block tracking-wider leading-none">Temperature</span>
                <span className="text-xs font-bold text-slate-700">{report.metrics.temperature}°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bottom elements */}
        <div className="mt-4 flex justify-between items-center pt-3 border-t border-slate-100 flex-wrap gap-2">
          <div className="flex items-center gap-3 text-slate-400 text-[11px] font-semibold tracking-tight">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {report.date}
            </span>
            <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {report.time}
            </span>
          </div>
          
          <button 
            id={`btn-view-details-${report.id}`}
            onClick={() => onViewDetails(report)}
            className="text-[--color-brand-secondary] font-extrabold text-xs tracking-wider uppercase flex items-center gap-1 group-hover:gap-1.5 transition-all hover:text-emerald-700"
          >
            <span>Analyze Chemistry</span> 
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

// Internal vector icon to display on empty states
const DropletsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
  </svg>
);
