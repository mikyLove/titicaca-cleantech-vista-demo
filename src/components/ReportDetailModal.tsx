import React, { useState } from 'react';
import { WaterReport } from '../types';
import { 
  X, 
  MapPin, 
  Thermometer, 
  Droplet, 
  Compass, 
  GlassWater, 
  Flame, 
  Info,
  CheckCircle,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

interface ReportDetailModalProps {
  report: WaterReport;
  onClose: () => void;
  onUpdateStatus: (reportId: string, newStatus: 'pending' | 'validated' | 'rejected') => void;
}

export const ReportDetailModal: React.FC<ReportDetailModalProps> = ({ 
  report, 
  onClose,
  onUpdateStatus
}) => {
  const [currentStatus, setCurrentStatus] = useState(report.status);

  const handleStatusChange = (status: 'pending' | 'validated' | 'rejected') => {
    setCurrentStatus(status);
    onUpdateStatus(report.id, status);
  };

  const getUrgencyText = (ph: number, oxygen: number) => {
    if (ph > 8.4 || ph < 6.8 || oxygen < 6.5) {
      return { text: 'Critical: Eutrophication Ecosystem Threat Detected', color: 'text-rose-600 bg-rose-50 border-rose-100' };
    }
    return { text: 'Nominal Range: Healthy aquatic threshold maintained', color: 'text-teal-700 bg-teal-50 border-teal-100' };
  };

  const statusAlert = getUrgencyText(report.metrics.ph, report.metrics.dissolvedOxygen);

  const chemicalMetrics = [
    { name: 'pH Balance', val: report.metrics.ph, unit: 'pH', desc: 'Ideal standard: 7.5 - 8.5', limit: 8.5, icon: Flame },
    { name: 'Dissolved Oxygen', val: report.metrics.dissolvedOxygen, unit: 'mg/L', desc: 'Ideal standard: > 7.0 mg/L', limit: 7.0, icon: GlassWater },
    { name: 'Water Toxicity Salinity', val: report.metrics.salinity, unit: 'g/kg', desc: 'Typical clean: < 1.15 g/kg', limit: 1.15, icon: Droplet },
    { name: 'Turbidity Index', val: report.metrics.turbidity, unit: 'NTU', desc: 'Clear: < 15 NTU', limit: 15.0, icon: Compass },
    { name: 'Ambient Temp', val: report.metrics.temperature, unit: '°C', desc: 'Seasonal normal: 11°C - 16°C', limit: 16.0, icon: Thermometer },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="report-detail-card"
        className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        {/* Header Title */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] bg-sky-500/20 text-sky-300 font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
              Data Analysis Profile
            </span>
            <h3 className="font-bold text-lg md:text-xl text-white leading-tight line-clamp-1">{report.title}</h3>
          </div>
          <button 
            id="btn-close-modal"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-grow">
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500 font-semibold bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-[--color-brand-secondary]" />
              {report.location} ({report.sector})
            </span>
            <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span>Recorded: {report.date} at {report.time}</span>
            <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span className="text-teal-700 font-bold">Observer: {report.createdBy}</span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h5 className="font-bold text-slate-800 text-sm">Incident Description</h5>
            <p className="text-slate-600 text-sm leading-relaxed">{report.description}</p>
          </div>

          {/* Diagnostic Status Box */}
          <div className={`p-4 rounded-xl border flex items-center gap-3.5 ${statusAlert.color}`}>
            <Info className="h-5 w-5 shrink-0" />
            <span className="text-xs font-bold leading-normal">{statusAlert.text}</span>
          </div>

          {/* Metrics Data Grid */}
          <div className="space-y-4">
            <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-lg">science</span>
              Water Chemistry & Telemetry Readings
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chemicalMetrics.map((metric, i) => {
                const icon = metric.icon;
                const isOverLimit = metric.name === 'pH Balance' || metric.name === 'Water Toxicity Salinity' || metric.name === 'Turbidity Index'
                  ? metric.val > metric.limit
                  : metric.val < metric.limit;
                
                return (
                  <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-800">{metric.name}</span>
                      <p className="text-[10px] text-slate-400 font-medium">{metric.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-lg font-extrabold ${isOverLimit ? 'text-rose-600' : 'text-slate-800'}`}>
                        {metric.val}
                      </span>
                      <span className="text-slate-400 text-xs font-bold ml-1">{metric.unit}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Optional Image */}
          {report.imageUrl && (
            <div className="space-y-2">
              <h5 className="font-bold text-slate-800 text-sm">Media Attachment</h5>
              <div className="rounded-2xl overflow-hidden border border-slate-200 max-h-60 bg-slate-100">
                <img src={report.imageUrl} alt="Attached Evidence" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>

        {/* Footer Audit Tools */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-slate-500 font-bold text-xs uppercase tracking-wider block">Modify Validation Audit</span>
            <span className="text-[10px] text-slate-400 font-medium">As researcher you have level authorization to audit status</span>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button 
              id="btn-audit-validate"
              onClick={() => handleStatusChange('validated')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 border ${
                currentStatus === 'validated'
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <CheckCircle className="h-4 w-4" />
              Validate
            </button>
            <button 
              id="btn-audit-reject"
              onClick={() => handleStatusChange('rejected')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 border ${
                currentStatus === 'rejected'
                  ? 'bg-rose-600 text-white border-rose-700'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
              Reject
            </button>
            <button 
              id="btn-audit-pending"
              onClick={() => handleStatusChange('pending')}
              className={`p-2 rounded-xl text-slate-600 border border-slate-300 hover:bg-slate-100 transition-all ${
                currentStatus === 'pending' ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-white'
              }`}
              title="Reset to Pending"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
