import React, { useState } from 'react';
import { WaterReport, WaterMetrics, User } from '../types';
import { X, Save, FileUp, Droplet, Compass, GlassWater, Thermometer, Flame } from 'lucide-react';

interface CreateReportModalProps {
  currentUser: User;
  onClose: () => void;
  onSubmit: (report: Partial<WaterReport>) => void;
}

export const CreateReportModal: React.FC<CreateReportModalProps> = ({
  currentUser,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [sector, setSector] = useState('Puno Bay NW');
  const [country, setCountry] = useState<'Peru' | 'Bolivia'>('Peru');
  const [customLocation, setCustomLocation] = useState('');

  // Water chemical statistics
  const [ph, setPh] = useState(8.1);
  const [salinity, setSalinity] = useState(1.1);
  const [turbidity, setTurbidity] = useState(10.0);
  const [temperature, setTemperature] = useState(13.5);
  const [oxygen, setOxygen] = useState(7.5);

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Predefined Sector listings for Lake Titicaca
  const sectors = [
    'Puno Bay NW',
    'Isla del Sol Sector',
    'Copacabana Shoreline',
    'Chucuito Basin',
    'Guaqui Port Sector',
    'Titicaca Mayor Deep Basin',
  ];

  // Handle local file upload and convert to base64 (with validation)
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    const maxBytes = 2 * 1024 * 1024; // 2MB
    if (!allowed.includes(file.type)) {
      alert('Invalid image type. Only JPEG, PNG and WebP are allowed.');
      return;
    }
    if (file.size > maxBytes) {
      alert('File size exceeds the 2MB limit.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const locationText = customLocation.trim() 
      ? customLocation.trim() 
      : `${country === 'Peru' ? 'Peru' : 'Bolivia'}, ${sector}`;

    const formattedMetrics: WaterMetrics = {
      ph,
      salinity,
      turbidity,
      temperature,
      dissolvedOxygen: oxygen,
      nitrogen: parseFloat((Math.random() * 2).toFixed(2)), // auto mock auxiliary metrics
      phosphorus: parseFloat((Math.random() * 0.2).toFixed(2)),
    };

    onSubmit({
      title,
      description,
      location: locationText,
      country,
      sector,
      imageUrl: imagePreview || undefined,
      metrics: formattedMetrics,
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="create-report-card"
        className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-[--color-brand-primary] text-white p-6 flex justify-between items-center shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] bg-secondary-container text-on-secondary-container font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              New Log Entry
            </span>
            <h3 className="font-bold text-lg md:text-xl text-white">Create Water Quality Report</h3>
          </div>
          <button 
            id="btn-close-create-modal"
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleFormSubmit} className="flex-grow flex flex-col overflow-hidden">
          <div className="p-6 md:p-8 overflow-y-auto space-y-6">
            {/* Title & Description */}
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Report Title *</label>
                <input
                  id="input-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Nutrient Enrichment Observation"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-medium"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Scientific Synopsis *</label>
                <textarea
                  id="input-description"
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize water conditions, biological sightings, or local ecological trends observed..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-medium"
                />
              </div>
            </div>

            {/* Geography & Sectors */}
            <div className="space-y-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Geographic Location Parameters</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-slate-500 text-[10px] font-bold uppercase">Sovereign Territory</label>
                  <select
                    id="select-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value as 'Peru' | 'Bolivia')}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:ring-teal-500 focus:border-teal-500"
                  >
                    <option value="Peru">Peru (West Lake)</option>
                    <option value="Bolivia">Bolivia (East Lake)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-slate-500 text-[10px] font-bold uppercase">Monitoring Sector Slot</label>
                  <select
                    id="select-sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:ring-teal-500 focus:border-teal-500"
                  >
                    {sectors.map((sec, i) => (
                      <option key={i} value={sec}>{sec}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 text-[10px] font-bold uppercase">Custom Coordinate / Location Name (Optional)</label>
                <input
                  id="input-custom-location"
                  type="text"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  placeholder="e.g. Copacabana Bay - Pier 3 (Leave empty to auto-build)"
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:ring-teal-500 focus:border-teal-500"
                />
              </div>
            </div>

            {/* Chemical Metrics input fields list with icons */}
            <div className="space-y-4">
              <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">science</span>
                Physicochemical Laboratory Metrics
              </h5>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {/* pH */}
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex flex-col gap-1.5 justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <Flame className="h-3 w-3 text-red-500" /> pH level
                  </span>
                  <input
                    id="input-metric-ph"
                    type="number"
                    step="0.1"
                    min="0"
                    max="14"
                    value={ph}
                    onChange={(e) => setPh(parseFloat(e.target.value))}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-800"
                  />
                </div>

                {/* Salinity */}
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex flex-col gap-1.5 justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <Droplet className="h-3 w-3 text-sky-500" /> Salinity (g/kg)
                  </span>
                  <input
                    id="input-metric-salinity"
                    type="number"
                    step="0.05"
                    min="0"
                    value={salinity}
                    onChange={(e) => setSalinity(parseFloat(e.target.value))}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-800"
                  />
                </div>

                {/* Turbidity */}
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex flex-col gap-1.5 justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <Compass className="h-3 w-3 text-indigo-500" /> Turbidity (NTU)
                  </span>
                  <input
                    id="input-metric-turbidity"
                    type="number"
                    step="0.5"
                    min="0"
                    value={turbidity}
                    onChange={(e) => setTurbidity(parseFloat(e.target.value))}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-800"
                  />
                </div>

                {/* Temperature */}
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex flex-col gap-1.5 justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <Thermometer className="h-3 w-3 text-orange-500" /> Temp (°C)
                  </span>
                  <input
                    id="input-metric-temp"
                    type="number"
                    step="0.2"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-800"
                  />
                </div>

                {/* Oxygen */}
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex flex-col gap-1.5 justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <GlassWater className="h-3 w-3 text-emerald-500" /> Dissolved O²
                  </span>
                  <input
                    id="input-metric-oxygen"
                    type="number"
                    step="0.1"
                    min="0"
                    value={oxygen}
                    onChange={(e) => setOxygen(parseFloat(e.target.value))}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Optional Image Upload */}
            <div className="space-y-3">
              <label className="text-slate-700 text-xs font-bold uppercase tracking-wide">Optional Media Evidence</label>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <FileUp className="h-8 w-8 text-slate-400 mb-2" />
                      <p className="text-xs text-slate-500 font-bold">Upload water sample image</p>
                      <p className="text-[10px] text-slate-400 mt-1">PNG, JPG, BMP up to 3MB</p>
                    </div>
                    <input
                      id="upload-image-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {imagePreview && (
                  <div className="relative mt-2 rounded-xl overflow-hidden border border-slate-300 max-h-40 bg-slate-50">
                    <img src={imagePreview} alt="Upload Preview" className="w-full h-full object-cover" />
                    <button
                      id="btn-remove-preview-image"
                      type="button"
                      onClick={() => setImagePreview(null)}
                      className="absolute top-2 right-2 bg-slate-900/80 hover:bg-slate-900 p-1.5 rounded-lg text-white shadow"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons footer */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 shrink-0 flex gap-3 justify-end">
            <button
              id="btn-cancel-create"
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors bg-white shadow-sm"
            >
              Cancel
            </button>
            <button
              id="btn-submit-report"
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[--color-brand-primary] text-white hover:bg-[--color-brand-primary-container] font-bold text-xs transition-colors shadow-md flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" />
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
