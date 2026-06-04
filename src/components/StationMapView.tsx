import React, { useState } from 'react';
import { MapPin, Compass, ShieldCheck, Activity, Users, Settings } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  coords: { x: number; y: number };
  country: 'Peru' | 'Bolivia';
  index: 'Excellent' | 'Stable' | 'Action Needed';
  colorClass: string;
  ph: number;
  oxy: string;
  operator: string;
}

export const StationMapView: React.FC = () => {
  const [selectedStation, setSelectedStation] = useState<Station | null>({
    id: 'st-01',
    name: 'Puno NW Research Buoy',
    coords: { x: 120, y: 70 },
    country: 'Peru',
    index: 'Stable',
    colorClass: 'bg-teal-500 text-teal-700',
    ph: 8.2,
    oxy: '7.8 mg/L',
    operator: 'Dr. Alex Mercer'
  });

  const stations: Station[] = [
    {
      id: 'st-01',
      name: 'Puno NW Research Buoy',
      coords: { x: 120, y: 70 },
      country: 'Peru',
      index: 'Stable',
      colorClass: 'bg-teal-500 text-teal-700',
      ph: 8.2,
      oxy: '7.8 mg/L',
      operator: 'Dr. Alex Mercer'
    },
    {
      id: 'st-02',
      name: 'Isla del Sol Basin Station',
      coords: { x: 260, y: 130 },
      country: 'Bolivia',
      index: 'Action Needed',
      colorClass: 'bg-amber-500 text-amber-700',
      ph: 8.4,
      oxy: '6.2 mg/L',
      operator: 'Eng. Diego Flores'
    },
    {
      id: 'st-03',
      name: 'Chucuito Deep Automated Float',
      coords: { x: 190, y: 110 },
      country: 'Peru',
      index: 'Excellent',
      colorClass: 'bg-emerald-500 text-emerald-700',
      ph: 7.9,
      oxy: '8.4 mg/L',
      operator: 'Dr. Alex Mercer'
    },
    {
      id: 'st-04',
      name: 'Copacabana Shore probe',
      coords: { x: 310, y: 180 },
      country: 'Bolivia',
      index: 'Stable',
      colorClass: 'bg-teal-500 text-teal-700',
      ph: 8.0,
      oxy: '7.1 mg/L',
      operator: 'Assoc. Prof. Maria Choque'
    }
  ];

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      {/* Header */}
      <div>
        <h3 className="font-bold text-slate-900 text-lg md:text-xl flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-2xl">map</span>
          Interactive Lake Station Map
        </h3>
        <p className="text-xs text-slate-500 font-semibold mt-1">Satellite synced telemetry stations & environmental checkpoints</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Vector illustration (Col-8) */}
        <div className="lg:col-span-8 bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-center relative min-h-80 overflow-hidden" id="interactive-map-frame">
          
          {/* Compass Rose */}
          <div className="absolute top-4 left-4 flex items-center gap-2 text-slate-400 bg-white/70 backdrop-blur-sm p-2 rounded-xl border border-slate-200 shadow-sm">
            <Compass className="h-5 w-5 animate-spin-slow text-slate-600" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Puno Bay grid</span>
          </div>

          {/* SVG Map of Titicaca Lake Outline */}
          <div className="relative w-full max-w-lg aspect-[4/3] scale-100">
            <svg 
              className="w-full h-full drop-shadow-md" 
              viewBox="0 0 500 300" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Lake Grande (Large Northwestern section) */}
              <path 
                d="M 50 140 C 40 80, 110 50, 150 40 C 210 30, 260 60, 290 80 C 330 110, 310 160, 260 170 C 220 180, 190 150, 150 160 C 110 170, 60 200, 50 140 Z" 
                fill="#003366" 
                fillOpacity="0.8" 
                stroke="#001e40" 
                strokeWidth="3"
                className="transition-opacity hover:fill-opacity-90 duration-300"
              />
              
              {/* Strait of Tiquina (Middle Joiner) */}
              <path 
                d="M 280 120 Q 320 140, 350 155" 
                stroke="#003366" 
                strokeWidth="14" 
                strokeLinecap="round"
              />

              {/* Lago Pequeño (Lago Huiñaimarca - Small southeastern section) */}
              <ellipse 
                cx="380" 
                cy="180" 
                rx="60" 
                ry="40" 
                fill="#003366" 
                fillOpacity="0.8" 
                stroke="#001e40" 
                strokeWidth="3"
              />

              {/* Decorative Land features islands */}
              {/* Isla del Sol */}
              <polygon points="230,105 245,115 235,125" fill="#f2f4f6" stroke="#c3c6d1" strokeWidth="1.5" />
              {/* Isla de la Luna */}
              <polygon points="265,135 275,140 268,145" fill="#f2f4f6" stroke="#c3c6d1" strokeWidth="1.5" />
            </svg>

            {/* Glowing Stations */}
            {stations.map((station) => {
              const isSelected = selectedStation?.id === station.id;
              return (
                <button
                  id={`map-station-${station.id}`}
                  key={station.id}
                  onClick={() => setSelectedStation(station)}
                  style={{ top: `${(station.coords.y / 300) * 100}%`, left: `${(station.coords.x / 500) * 100}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 focus:outline-none"
                >
                  <span className="relative flex h-5 w-5 justify-center items-center">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      station.index === 'Action Needed' ? 'bg-red-400' : 'bg-teal-400'
                    }`}></span>
                    <span className={`relative inline-flex rounded-full h-3 w-3 shadow-md border border-white transition-all duration-300 ${
                      isSelected ? 'scale-125 ring-4 ring-offset-2 ring-teal-500' : ''
                    } ${
                      station.index === 'Action Needed' ? 'bg-rose-500' : 'bg-teal-500'
                    }`}></span>
                  </span>
                  
                  {/* Hover tooltip label */}
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
                    {station.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Station Panel (Col-4) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {selectedStation ? (
            <div id="selected-station-card" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 animate-in fade-in duration-200">
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Station telemetry</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase ${
                  selectedStation.index === 'Action Needed'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : selectedStation.index === 'Excellent'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-teal-50 text-teal-700 border-teal-200'
                }`}>
                  {selectedStation.index}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-md">{selectedStation.name}</h4>
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-1.5 font-semibold">
                  <MapPin className="h-4 w-4 text-[--color-brand-secondary]" />
                  <span>Lake Region: {selectedStation.country} Territory</span>
                </div>
              </div>

              <hr className="border-slate-100" />

              <div className="space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-semibold">Dissolved Oxygen</span>
                  <span className="font-extrabold text-slate-900 text-sm">{selectedStation.oxy}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-semibold">Hydro-Ph readings</span>
                  <span className="font-extrabold text-slate-900 text-sm">{selectedStation.ph}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-xs font-semibold">Observatory Lead</span>
                  <span className="font-bold text-slate-700 text-xs flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    {selectedStation.operator}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center text-slate-400  h-48">
              <span className="material-symbols-outlined text-4xl mb-2 text-slate-300">map</span>
              <p className="text-xs font-medium">Select a station checkpoint on the map to visualize immediate environmental telemetry.</p>
            </div>
          )}

          <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-xl flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-secondary font-bold text-xs">Academic Coordination</span>
              <p className="text-[10px] text-teal-800 leading-relaxed">
                Buoy diagnostics are maintained jointly by ALT (Binational Authority of Lake Titicaca). Inconsistencies default to nearest Puno core hub.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
