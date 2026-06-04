import React, { useState } from 'react';
import { 
  TrendingUp, 
  Activity, 
  AlertCircle, 
  Info, 
  LineChart, 
  Settings, 
  HelpCircle 
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState<'oxygen' | 'salinity' | 'temperature'>('oxygen');

  // Vector coordinates for custom line plots
  const oxygenPoints = "30,120 130,80 230,95 330,70 430,45 530,60 630,50";
  const salinityPoints = "30,50 130,55 230,75 330,90 430,120 530,110 630,130";
  const tempPoints = "30,130 130,110 230,85 330,65 430,75 530,95 630,105";

  const dates = ['Jul 23', 'Aug 23', 'Sep 23', 'Oct 23', 'Nov 23', 'Dec 23', 'Jan 24'];

  const segments = {
    oxygen: {
      title: 'Dissolved Oxygen Variance',
      unit: 'mg/L',
      avg: '8.12 mg/L',
      status: 'Stable',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      description: 'Historical records verify acceptable oxygen levels for endemic trout conservation. Localised declines in coastal bay sectors are under ongoing evaluation.',
      points: oxygenPoints,
      stroke: '#0d9488' // teal-600
    },
    salinity: {
      title: 'TDS / Salinity Progression',
      unit: 'g/kg',
      avg: '1.24 g/kg',
      status: 'Elevated Trend',
      statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
      description: 'Runoff from river tributaries has caused minor increases in southern shore salinity. Sustained tracking recommended for irrigation limits.',
      points: salinityPoints,
      stroke: '#d97706' // amber-600
    },
    temperature: {
      title: 'Thermal Stratification',
      unit: '°C',
      avg: '13.8°C',
      status: 'Active Warming',
      statusColor: 'text-rose-700 bg-rose-50 border-rose-200',
      description: 'Surface temperatures show a +0.4°C anomaly over the historical seasonal median. Deep basin levels (below 100m) remain isothermal at 11.2°C.',
      points: tempPoints,
      stroke: '#e11d48' // rose-600
    }
  };

  const current = segments[activeSegment];

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg md:text-xl flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-2xl">monitoring</span>
            Scientific Data Analytics & Trends
          </h3>
          <p className="text-xs text-slate-500 font-semibold mt-1">Inter-seasonal physicochemical tracking model for Lake Titicaca</p>
        </div>

        {/* View Switchers */}
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
          {(Object.keys(segments) as Array<keyof typeof segments>).map((seg) => (
            <button
              id={`btn-segment-${seg}`}
              key={seg}
              onClick={() => setActiveSegment(seg)}
              className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${
                activeSegment === seg
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Vector SVG Chart (Col-8) */}
        <div className="lg:col-span-8 bg-slate-50/50 p-6 rounded-2xl border border-slate-100 flex flex-col gap-4">
          <div className="flex justify-between items-center px-1 border-b border-slate-200/60 pb-3">
            <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">{current.title}</span>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: current.stroke }}></span>
              <span>Observed Median</span>
            </div>
          </div>

          {/* SVG Canvas */}
          <div className="relative h-60 w-full" id="svg-chart-workspace">
            <svg className="w-full h-full" viewBox="0 0 660 180" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="660" y2="30" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="0" y1="75" x2="660" y2="75" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="0" y1="120" x2="660" y2="120" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="0" y1="160" x2="660" y2="160" stroke="#f1f5f9" strokeWidth="1.5" />

              {/* Chart Line Plot */}
              <polyline
                fill="none"
                stroke={current.stroke}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={current.points}
              />

              {/* Highlights dots on points */}
              {current.points.split(' ').map((point, index) => {
                const [x, y] = point.split(',');
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="4.5"
                    fill="#ffffff"
                    stroke={current.stroke}
                    strokeWidth="3"
                  />
                );
              })}
            </svg>
          </div>

          {/* Timeline labels */}
          <div className="flex justify-between px-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            {dates.map((date, i) => (
              <span key={i}>{date}</span>
            ))}
          </div>
        </div>

        {/* Technical Summary cards (Col-4) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Telemetry Properties</span>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-slate-500 text-xs font-semibold">Analytical Median</span>
                <span className="font-bold text-slate-900 text-sm">{current.avg}</span>
              </div>
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-slate-500 text-xs font-semibold">Active Status</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${current.statusColor}`}>
                  {current.status}
                </span>
              </div>
            </div>
            <hr className="border-slate-100" />
            <p className="text-xs text-slate-500 leading-relaxed font-medium">{current.description}</p>
          </div>

          <div className="p-4 bg-teal-50 border border-teal-100/70 rounded-xl flex items-start gap-3">
            <Info className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-teal-900 font-bold text-xs leading-none">Lake Stratification Warning</span>
              <p className="text-[10px] text-teal-700/80 leading-relaxed">
                Seasonal thermocline depth resides stable at 90m bounds. Eutrophication levels present normal coefficients outside regional hotspots.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
