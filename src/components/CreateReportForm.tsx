import React, { useState, useRef } from 'react';
import { User, WaterReport, WaterMetrics } from '../types';
import { Save, FileUp, Droplet, Compass, GlassWater, Thermometer, Flame, X, AlertCircle, Sparkles } from 'lucide-react';

interface CreateReportFormProps {
  currentUser: User;
  onSubmit: (report: Partial<WaterReport>) => void;
  onSuccess: () => void;
}

export const CreateReportForm: React.FC<CreateReportFormProps> = ({
  currentUser,
  onSubmit,
  onSuccess,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [sector, setSector] = useState('Puno Bay NW');
  const [country, setCountry] = useState<'Peru' | 'Bolivia'>('Peru');
  const [customLocation, setCustomLocation] = useState('');

  // Sane Defaults for Water diagnostics
  const [ph, setPh] = useState<string>('8.1');
  const [salinity, setSalinity] = useState<string>('1.1');
  const [turbidity, setTurbidity] = useState<string>('10.0');
  const [temperature, setTemperature] = useState<string>('13.5');
  const [oxygen, setOxygen] = useState<string>('7.5');

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Field validation states
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [touched, setTouched] = useState<{ title?: boolean; description?: boolean }>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  const sectors = [
    'Puno Bay NW',
    'Isla del Sol Sector',
    'Copacabana Shoreline',
    'Chucuito Basin',
    'Guaqui Port Sector',
    'Titicaca Mayor Deep Basin',
  ];

  const handleImageFile = (file: File) => {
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

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const validate = () => {
    const newErrors: { title?: string; description?: string } = {};
    if (!title.trim()) {
      newErrors.title = 'Report Title is strictly required for database registration.';
    } else if (title.trim().length < 5) {
      newErrors.title = 'Report Title must be at least 5 characters to be descriptive.';
    }

    if (!description.trim()) {
      newErrors.description = 'Scientific Synopsis is required to audit conditions.';
    } else if (description.trim().length < 15) {
      newErrors.description = 'Please extend the synopsis to at least 15 characters to explain findings.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: 'title' | 'description') => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validate();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Set all fields as touched to trigger validation visuals
    setTouched({ title: true, description: true });
    
    if (!validate()) {
      return;
    }

    const locationText = customLocation.trim() 
      ? customLocation.trim() 
      : `${country === 'Peru' ? 'Peru' : 'Bolivia'}, ${sector}`;

    const parsedPh = parseFloat(ph) || 8.0;
    const parsedSalinity = parseFloat(salinity) || 1.0;
    const parsedTurbidity = parseFloat(turbidity) || 10.0;
    const parsedTemperature = parseFloat(temperature) || 14.0;
    const parsedOxygen = parseFloat(oxygen) || 7.5;

    const formattedMetrics: WaterMetrics = {
      ph: parsedPh,
      salinity: parsedSalinity,
      turbidity: parsedTurbidity,
      temperature: parsedTemperature,
      dissolvedOxygen: parsedOxygen,
      nitrogen: parseFloat((Math.random() * 2).toFixed(2)),
      phosphorus: parseFloat((Math.random() * 0.2).toFixed(2)),
    };

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      location: locationText,
      country,
      sector,
      imageUrl: imagePreview || undefined,
      metrics: formattedMetrics,
    });

    // Reset Form fields
    setTitle('');
    setDescription('');
    setCustomLocation('');
    setPh('8.1');
    setSalinity('1.1');
    setTurbidity('10.0');
    setTemperature('13.5');
    setOxygen('7.5');
    setImagePreview(null);
    setErrors({});
    setTouched({});

    // Call successful callback which displays success message
    onSuccess();
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="environmental-sampler-card">
      <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-xl border border-emerald-500/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-white">Record Sample</h4>
            <p className="text-[10px] text-slate-400 font-medium">Add field observation telemetry</p>
          </div>
        </div>
        <span className="text-[9px] font-bold uppercase py-0.5 px-2 rounded-md bg-slate-800 text-sky-400 tracking-wider">
          Node-Online
        </span>
      </div>

      <form onSubmit={handleFormSubmit} className="p-5 space-y-4">
        {/* Title */}
        <div className="space-y-1">
          <div className="flex justify-between items-baseline">
            <label className="text-slate-800 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <span>Report Title</span>
              <span className="text-rose-500">*</span>
            </label>
            {touched.title && errors.title && (
              <span className="text-rose-500 text-[9px] font-bold uppercase tracking-wide flex items-center gap-0.5">
                <AlertCircle className="h-3 w-3" /> Required
              </span>
            )}
          </div>
          <input
            id="inline-input-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (touched.title) validate();
            }}
            onBlur={() => handleBlur('title')}
            placeholder="e.g. Algal Bloom Concentration Profile"
            className={`w-full bg-slate-50 border ${
              touched.title && errors.title ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-550 bg-rose-50/10' : 'border-slate-100 focus:ring-emerald-100 focus:border-emerald-500'
            } rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all font-medium`}
          />
          {touched.title && errors.title && (
            <p className="text-rose-500 text-[10px] font-semibold mt-0.5">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-1">
          <div className="flex justify-between items-baseline">
            <label className="text-slate-800 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <span>Scientific Synopsis</span>
              <span className="text-rose-500">*</span>
            </label>
            {touched.description && errors.description && (
              <span className="text-rose-500 text-[9px] font-bold uppercase tracking-wide flex items-center gap-0.5">
                <AlertCircle className="h-3 w-3" /> Required
              </span>
            )}
          </div>
          <textarea
            id="inline-input-description"
            rows={3}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (touched.description) validate();
            }}
            onBlur={() => handleBlur('description')}
            placeholder="Document biological sightings, aquatic surface anomalies, or domestic effluent indicators..."
            className={`w-full bg-slate-50 border ${
              touched.description && errors.description ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-550 bg-rose-50/10' : 'border-slate-100 focus:ring-emerald-100 focus:border-emerald-500'
            } rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all font-medium resize-none`}
          />
          {touched.description && errors.description && (
            <p className="text-rose-500 text-[10px] font-semibold mt-0.5">{errors.description}</p>
          )}
        </div>

        {/* Location selectors */}
        <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
          <span className="text-slate-800 text-[9px] font-extrabold uppercase tracking-wide block">Spatial Coordinates</span>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-500 text-[9px] font-bold uppercase">Territory Scope</label>
              <select
                id="inline-select-country"
                value={country}
                onChange={(e) => setCountry(e.target.value as 'Peru' | 'Bolivia')}
                className="w-full bg-white border border-slate-100 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-700 focus:outline-none"
              >
                <option value="Peru">Peru (West Lake)</option>
                <option value="Bolivia">Bolivia (East Lake)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-500 text-[9px] font-bold uppercase">Sectors Registry</label>
              <select
                id="inline-select-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-700 focus:outline-none truncate"
              >
                {sectors.map((sec, i) => (
                  <option key={i} value={sec}>{sec}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-500 text-[9px] font-bold uppercase">Custom Coordinate / Sighting Point (Optional)</label>
            <input
              id="inline-input-custom-location"
              type="text"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              placeholder="e.g. Isla de la Luna - North Pier"
              className="w-full bg-white border border-slate-100 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-800 placeholder-slate-450 focus:outline-none"
            />
          </div>
        </div>

        {/* Chemical telemetry sliders/inputs */}
        <div className="space-y-3">
          <span className="text-slate-800 text-[9px] font-extrabold uppercase tracking-wider block">Diagnostics Board</span>
          
          <div className="grid grid-cols-2 gap-2">
            {/* pH */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition-colors p-2 rounded-xl border border-slate-50 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="p-1 bg-red-100 text-red-600 rounded-md shrink-0">
                  <Flame className="h-3 w-3" />
                </span>
                <span className="text-[9px] font-bold text-slate-500 uppercase truncate">pH</span>
              </div>
              <input
                id="inline-metric-ph"
                type="number"
                step="0.1"
                min="0"
                max="14"
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                className="w-14 bg-white border border-slate-100 rounded text-center text-xs font-bold text-slate-800 py-0.5 focus:outline-none focus:border-red-400"
              />
            </div>

            {/* Salinity */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition-colors p-2 rounded-xl border border-slate-50 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="p-1 bg-sky-100 text-sky-600 rounded-md shrink-0">
                  <Droplet className="h-3 w-3" />
                </span>
                <span className="text-[9px] font-bold text-slate-500 uppercase truncate">Salinity</span>
              </div>
              <input
                id="inline-metric-salinity"
                type="number"
                step="0.1"
                min="0"
                value={salinity}
                onChange={(e) => setSalinity(e.target.value)}
                className="w-14 bg-white border border-slate-100 rounded text-center text-xs font-bold text-slate-800 py-0.5 focus:outline-none focus:border-sky-450"
              />
            </div>

            {/* Dissolved Oxygen */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition-colors p-2 rounded-xl border border-slate-50 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="p-1 bg-emerald-100 text-emerald-600 rounded-md shrink-0">
                  <GlassWater className="h-3 w-3" />
                </span>
                <span className="text-[9px] font-bold text-slate-500 uppercase truncate">Oxygen O₂</span>
              </div>
              <input
                id="inline-metric-oxygen"
                type="number"
                step="0.1"
                min="0"
                value={oxygen}
                onChange={(e) => setOxygen(e.target.value)}
                className="w-14 bg-white border border-slate-100 rounded text-center text-xs font-bold text-slate-800 py-0.5 focus:outline-none focus:border-emerald-440"
              />
            </div>

            {/* Temperature */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition-colors p-2 rounded-xl border border-slate-50 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="p-1 bg-amber-100 text-amber-600 rounded-md shrink-0">
                  <Thermometer className="h-3 w-3" />
                </span>
                <span className="text-[9px] font-bold text-slate-500 uppercase truncate">Temp °C</span>
              </div>
              <input
                id="inline-metric-temp"
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-14 bg-white border border-slate-100 rounded text-center text-xs font-bold text-slate-800 py-0.5 focus:outline-none focus:border-amber-440"
              />
            </div>

            {/* Turbidity */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition-colors p-2 rounded-xl border border-slate-50 flex items-center justify-between gap-1.5 col-span-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="p-1 bg-indigo-100 text-indigo-600 rounded-md shrink-0">
                  <Compass className="h-3 w-3" />
                </span>
                <span className="text-[9px] font-bold text-slate-500 uppercase truncate">Turbidity (NTU)</span>
              </div>
              <input
                id="inline-metric-turbidity"
                type="number"
                step="0.5"
                min="0"
                value={turbidity}
                onChange={(e) => setTurbidity(e.target.value)}
                className="w-20 bg-white border border-slate-100 rounded text-center text-xs font-bold text-slate-800 py-0.5 focus:outline-none focus:border-indigo-440"
              />
            </div>
          </div>
        </div>

        {/* Drag Drop File Upload Area */}
        <div className="space-y-1.5">
          <label className="text-slate-800 text-[10px] font-bold uppercase tracking-wider block">Visual Sample Evidence</label>
          <div 
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center p-3.5 border-2 border-dashed ${
              dragActive ? 'border-emerald-500 bg-emerald-500/5' : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
            } rounded-2xl cursor-pointer hover:bg-slate-50 transition-all duration-200 text-center`}
            onClick={triggerFileSelect}
          >
                <input
                  id="inline-upload-image"
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleImageFileChange}
                />
            
            {imagePreview ? (
              <div className="relative w-full h-24 rounded-lg overflow-hidden border border-slate-100">
                <img src={imagePreview} alt="Sighting Evidence Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  id="btn-remove-inline-img"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImagePreview(null);
                  }}
                  className="absolute top-1 right-1 bg-slate-900/80 hover:bg-slate-900 p-1 rounded-md text-white shadow-md transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-slate-400">
                <FileUp className="h-5 w-5 text-slate-400 mb-1" />
                <span className="text-[10px] font-bold text-slate-600">Drag image here or click</span>
                <span className="text-[8px] text-slate-400 mt-0.5 uppercase tracking-wide">Allowed: JPEG, PNG, WebP — max 2MB</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-save-interactive-sample"
          type="submit"
          className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow p-2.5 flex items-center justify-center gap-1.5 shrink-0 hover:shadow-md active:scale-[0.99]"
        >
          <Save className="h-4 w-4" />
          <span>Register Sample</span>
        </button>
      </form>
    </div>
  );
};
