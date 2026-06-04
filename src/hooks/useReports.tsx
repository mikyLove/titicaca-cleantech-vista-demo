import { useEffect, useState, useCallback } from 'react';
import { WaterReport } from '../types';
import { SEED_REPORTS } from '../mockData';

export const useReports = (pollInterval = 3000) => {
  const [reports, setReports] = useState<WaterReport[]>([]);

  // Load from storage or seed
  useEffect(() => {
    const saved = localStorage.getItem('titicaca_reports');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as WaterReport[];
        // merge seed items if missing
        const merged = [...parsed, ...SEED_REPORTS.filter(s => !parsed.some(p => p.id === s.id))];
        setReports(merged);
        localStorage.setItem('titicaca_reports', JSON.stringify(merged));
      } catch {
        setReports(SEED_REPORTS);
        localStorage.setItem('titicaca_reports', JSON.stringify(SEED_REPORTS));
      }
    } else {
      setReports(SEED_REPORTS);
      localStorage.setItem('titicaca_reports', JSON.stringify(SEED_REPORTS));
    }
  }, []);

  // Poll localStorage for external changes (to simulate multi-tab updates)
  useEffect(() => {
    const id = setInterval(() => {
      const saved = localStorage.getItem('titicaca_reports');
      if (!saved) return;
      try {
        const parsed = JSON.parse(saved) as WaterReport[];
        setReports(prev => {
          // quick equality check
          if (JSON.stringify(prev) === JSON.stringify(parsed)) return prev;
          return parsed;
        });
      } catch {
        // ignore
      }
    }, pollInterval);
    return () => clearInterval(id);
  }, [pollInterval]);

  const persist = useCallback((next: WaterReport[]) => {
    setReports(next);
    localStorage.setItem('titicaca_reports', JSON.stringify(next));
  }, []);

  const createReport = useCallback((report: Partial<WaterReport>, createdBy?: string) => {
    const fresh: WaterReport = {
      id: `rep-${Date.now()}`,
      title: report.title || 'Untitled Report',
      description: report.description || '',
      location: report.location || 'Unknown Coordinates',
      country: report.country || 'Peru',
      sector: report.sector || 'Puno Bay NW',
      status: 'pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      imageUrl: report.imageUrl,
      image_url: (report as any).image_url || report.imageUrl,
      createdBy: createdBy || (report as any).createdBy || 'unknown@local',
      user_id: (report as any).user_id || undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      metrics: report.metrics as any || { ph: 8.0, salinity: 1.0, turbidity: 10, temperature: 14, dissolvedOxygen: 7.5 }
    };
    persist([fresh, ...reports]);
    return fresh;
  }, [persist, reports]);

  const updateReport = useCallback((id: string, patch: Partial<WaterReport>) => {
    const next = reports.map(r => r.id === id ? { ...r, ...patch, updated_at: new Date().toISOString() } : r);
    persist(next);
    return next.find(r => r.id === id) || null;
  }, [persist, reports]);

  const deleteReport = useCallback((id: string) => {
    const next = reports.filter(r => r.id !== id);
    persist(next);
  }, [persist, reports]);

  const listReports = useCallback(() => {
    return reports;
  }, [reports]);

  const refresh = useCallback(() => {
    const saved = localStorage.getItem('titicaca_reports');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as WaterReport[];
      setReports(parsed);
    } catch {}
  }, []);

  return { reports, createReport, updateReport, deleteReport, listReports, refresh };
};
