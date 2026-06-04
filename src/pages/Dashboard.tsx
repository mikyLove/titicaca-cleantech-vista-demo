import React, { useState, useEffect } from 'react';
import { User, WaterReport } from '../types';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { StatsDashboard } from '../components/StatsDashboard';
import { ReportCard } from '../components/ReportCard';
import { ReportDetailModal } from '../components/ReportDetailModal';
import { CreateReportModal } from '../components/CreateReportModal';
import { CreateReportForm } from '../components/CreateReportForm';
import { AnalyticsView } from '../components/AnalyticsView';
import { StationMapView } from '../components/StationMapView';
import { SEED_REPORTS } from '../mockData';
import { useReports } from '../hooks/useReports';
import { Plus, BarChart3, Database, KeyRound, CheckSquare, Info, ShieldAlert, Sparkles } from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ currentUser, onLogout }) => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Reports hook (in-memory + localStorage simulated service)
  const { reports, createReport, updateReport, deleteReport, refresh } = useReports();

  // alias for clarity (some existing logic expects `allReports`)
  const allReports = reports;

  const [displayReports, setDisplayReports] = useState<WaterReport[]>([]);
  
  // Modals state
  const [selectedReport, setSelectedReport] = useState<WaterReport | null>(null);
  const [createReportOpen, setCreateReportOpen] = useState(false);

  // Row Level Security Simulator toggle
  const [rlsEnabled, setRlsEnabled] = useState(true);

  // Clear success notification banner state
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // keep displayReports in sync with hook reports and RLS
  useEffect(() => {
    if (rlsEnabled) {
      const owned = reports.filter(r => r.createdBy.toLowerCase() === currentUser.email.toLowerCase());
      setDisplayReports(owned);
    } else {
      setDisplayReports(reports);
    }
    setCurrentPageNum(1);
  }, [reports, rlsEnabled, currentUser]);

  // Filter reports dependent on RLS simulation state
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const reportsPerPage = 2;

  useEffect(() => {
    if (rlsEnabled) {
      // Row Level Security Simulated: only show reports created by current user
      const owned = allReports.filter(r => r.createdBy.toLowerCase() === currentUser.email.toLowerCase());
      setDisplayReports(owned);
    } else {
      // RLS disabled: view global administrative database view
      setDisplayReports(allReports);
    }
    setCurrentPageNum(1);
  }, [allReports, rlsEnabled, currentUser]);

  // Handle report creation submission
  const handleCreateReport = (newReportData: Partial<WaterReport>) => {
    const payload = { ...newReportData, user_id: currentUser.id } as Partial<WaterReport>;
    const fresh = createReport(payload, currentUser.email);
    setCreateReportOpen(false);
    setSuccessBanner(`Physicochemical specimen "${fresh.title}" successfully committed to local storage.`);
    setTimeout(() => setSuccessBanner(null), 10000);
  };

  // Handle report status change inside details modal
  const handleUpdateReportStatus = (reportId: string, newStatus: 'pending' | 'validated' | 'rejected') => {
    updateReport(reportId, { status: newStatus });
  };

  const totalReportsCount = displayReports.length;
  const totalPages = Math.ceil(totalReportsCount / reportsPerPage) || 1;
  const startIndex = (currentPageNum - 1) * reportsPerPage;
  const paginatedReports = displayReports.slice(startIndex, startIndex + reportsPerPage);

  return (
    <div className="bg-brand-surface min-h-screen text-slate-800 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar 
        currentUser={currentUser} 
        onLogout={onLogout} 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Grid Structure */}
      <div className="flex-grow pt-20 pb-24 lg:pb-12 max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar (Desktop only) */}
          <Sidebar 
            currentUser={currentUser} 
            onLogout={onLogout} 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {/* Active viewport area (Col-9) */}
          <main className="lg:col-span-9 flex flex-col gap-8">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Scientist Welcome Banner */}
                <div className="bg-[--color-brand-primary-container] text-white p-6 md:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden shadow-md">
                  <div className="relative z-10 space-y-1.5">
                    <span className="text-sky-300 font-bold text-[10px] uppercase tracking-widest">Scientist Hub Status</span>
                    <h2 className="font-bold text-lg md:text-2xl text-white tracking-tight">Welcome back, {currentUser.name.split(' ')[0]}</h2>
                    <p className="text-blue-100 text-xs md:text-sm max-w-sm">
                      Row Level Security simulator limits your query views specifically to environmental stations under your department scope.
                    </p>
                  </div>
                  <button 
                    id="btn-trigger-creator"
                    onClick={() => setCreateReportOpen(true)}
                    className="mt-5 md:mt-0 bg-[--color-brand-secondary] hover:bg-emerald-600 text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0 active:scale-95 lg:hidden"
                  >
                    <Plus className="h-4 w-4" />
                    Record Water Sample
                  </button>
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
                </div>

                {/* KPI Metrics Summary with Current User */}
                <StatsDashboard reports={displayReports} currentUser={currentUser} />

                {/* Clear Success Message Banner after report creation */}
                {successBanner && (
                  <div className="bg-emerald-50 border border-emerald-200/50 p-4 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-3 duration-300 shadow-sm" id="success-notification-alert">
                    <div className="flex items-center gap-3">
                      <span className="p-2.5 bg-emerald-500/10 text-emerald-600 rounded-xl shrink-0 shadow-sm">
                        <CheckSquare className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="font-extrabold text-slate-900 text-xs uppercase tracking-wider block">Station Registry Committed</span>
                        <p className="text-xs text-slate-600 font-medium">{successBanner}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSuccessBanner(null)}
                      className="p-1 px-3 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100/50 text-[10px] uppercase font-extrabold tracking-wider transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {/* TWO COLUMN RESPONSIVE GRID LAYOUT: Stacks on mobile/tablet, Side-By-Side on Desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Log Feed & Stats (col-span-7 on desktop, full on mobile) */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Sub-header Feed */}
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="space-y-0.5">
                        <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5 flex-wrap">
                          <span>Active Environmental Log Feed</span>
                          <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-100 text-[10px] font-bold text-teal-700 tracking-wide uppercase">
                            RLS Active
                          </span>
                        </h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                          Showing {displayReports.length} of {allReports.length} global files
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {/* Live RLS Toggle Switcher indicator in dashboard */}
                        <button
                          id="btn-toggle-rls"
                          onClick={() => setRlsEnabled(!rlsEnabled)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
                            rlsEnabled
                              ? 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100/60'
                              : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100/60'
                          }`}
                        >
                          <Database className="h-3.5 w-3.5" />
                          <span>RLS: {rlsEnabled ? 'Enabled' : 'Bypassed'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Reports Feed List with Pagination */}
                    <div className="flex flex-col gap-4">
                      {paginatedReports.length > 0 ? (
                        <>
                          {paginatedReports.map((report) => (
                            <ReportCard 
                              key={report.id} 
                              report={report} 
                              onViewDetails={(rep) => setSelectedReport(rep)}
                            />
                          ))}

                          {/* Interactive Pagination controls */}
                          <div className="flex items-center justify-between bg-white border border-slate-100 px-4 py-3.5 rounded-2xl shadow-sm mt-1" id="reports-pagination-controls">
                            <button
                              id="btn-pagination-prev"
                              disabled={currentPageNum === 1}
                              onClick={() => {
                                setCurrentPageNum(prev => Math.max(prev - 1, 1));
                                // Scroll gracefully to subheader
                                document.getElementById('btn-toggle-rls')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                              }}
                              className="px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm active:scale-98"
                            >
                              ← Prev
                            </button>
                            
                            <div className="flex flex-col items-center justify-center text-center">
                              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">
                                Page {currentPageNum} of {totalPages}
                              </span>
                              <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                                Showing {startIndex + 1}–{Math.min(startIndex + reportsPerPage, totalReportsCount)} of {totalReportsCount} entries
                              </span>
                            </div>

                            <button
                              id="btn-pagination-next"
                              disabled={currentPageNum === totalPages}
                              onClick={() => {
                                setCurrentPageNum(prev => Math.min(prev + 1, totalPages));
                                // Scroll gracefully to subheader
                                document.getElementById('btn-toggle-rls')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                              }}
                              className="px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm active:scale-98"
                            >
                              Next →
                            </button>
                          </div>
                        </>
                      ) : (
                        /* High-fidelity Improved Empty State */
                        <div id="empty-state-card" className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center max-w-lg mx-auto shadow-sm">
                          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-400 mb-4 shrink-0">
                            <Database className="h-8 w-8 text-slate-405" />
                          </div>
                          <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-2">No Reports Logged</h4>
                          <p className="text-slate-500 text-xs leading-relaxed mb-6">
                            Row-level security (RLS) is currently isolating database results for <strong className="text-slate-700">{currentUser.email}</strong>. No matching record exists. Draft a fresh test water sample to populate your feed!
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: SAMPLER FORM (col-span-5 on desktop, full on mobile for clean scrolling) */}
                  <div className="lg:col-span-5">
                    <CreateReportForm 
                      currentUser={currentUser}
                      onSubmit={handleCreateReport}
                      onSuccess={() => {
                        // handled on handleCreateReport
                      }}
                    />
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'analytics' && <AnalyticsView />}

            {activeTab === 'map' && <StationMapView />}

            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-lg md:text-xl">Database Master Records</h3>
                  <p className="subtitle text-xs text-slate-500 font-semibold uppercase">Review of all localized chemical profiles</p>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="text-xs text-slate-400 uppercase font-bold border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-4">ID</th>
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Sector</th>
                        <th className="py-3 px-4">PH</th>
                        <th className="py-3 px-4">Temp</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {displayReports.map((rep) => (
                        <tr key={rep.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3 px-4 text-xs font-bold text-slate-400">{rep.id}</td>
                          <td className="py-3 px-4 font-bold text-slate-900 truncate max-w-[200px]">{rep.title}</td>
                          <td className="py-3 px-4 text-xs">{rep.sector}</td>
                          <td className="py-3 px-4 text-xs text-slate-800 font-bold">{rep.metrics.ph}</td>
                          <td className="py-3 px-4 text-xs">{rep.metrics.temperature}°C</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                              rep.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}>{rep.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* RLS Technical Educational Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg md:text-xl flex items-center gap-2">
                    <Database className="h-5 w-5 text-sky-600" />
                    PostgreSQL Row Level Security (RLS) Hub
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">Simulating relational backend privacy thresholds</p>
                </div>

                <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-teal-900 font-bold text-xs uppercase tracking-wide">
                    <KeyRound className="h-4 w-4" />
                    <span>How RLS Protects Data</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    In a production deployment with PostgreSQL + Supabase, a Row Level Security policy blocks users from accessing other developers' records. The SQL engine automatically applies the policy filter <code>WHERE created_by = auth.uid()</code> server-side, preventing data leaks completely.
                  </p>
                </div>

                {/* Toggle configuration */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="space-y-1 text-center md:text-left">
                    <span className="font-bold text-slate-900 text-sm">Toggle Row Level Security</span>
                    <span className="text-xs text-slate-500 font-medium block">Deactivate to simulate super-admin bypassing RLS filters.</span>
                  </div>

                  <button
                    id="btn-settings-toggle"
                    onClick={() => setRlsEnabled(!rlsEnabled)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm flex items-center gap-2 border ${
                      rlsEnabled
                        ? 'bg-teal-600 text-white border-teal-700 hover:bg-teal-700'
                        : 'bg-rose-600 text-white border-rose-700 hover:bg-rose-700'
                    }`}
                  >
                    <span>RLS Simulation Status: {rlsEnabled ? 'ENABLED' : 'DISABLED'}</span>
                  </button>
                </div>

                <div className="border border-slate-100 p-5 rounded-2xl flex items-start gap-4">
                  <ShieldAlert className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-2 text-xs text-slate-600">
                    <span className="font-bold text-slate-900 block text-sm">Security Verification</span>
                    <p className="leading-relaxed">
                      Currently simulated: <strong className="text-slate-800">{rlsEnabled ? 'TRUE' : 'FALSE'}</strong>. 
                      With RLS enabled, you can only view reports submitted by <strong className="text-slate-800">{currentUser.email}</strong>. 
                      Turning this off queries the global database, allowing the view of all records (including other scientists' pre-seeded logs).
                    </p>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      {/* Technical Footer */}
      <footer className="mt-auto py-6 border-t border-slate-100 bg-white/50 backdrop-blur-sm shrink-0" id="environmental-mvp-footer">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Titicaca CleanTech MVP Platform</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center font-medium">
            <span>Framework: <strong className="text-slate-700 font-extrabold uppercase">React & Vite</strong></span>
            <span className="text-slate-300">•</span>
            <span>Identity & Data: <strong className="text-slate-700 font-extrabold uppercase">Supabase (Postgres & Auth)</strong></span>
            <span className="text-slate-300">•</span>
            <span>Delivery Service: <strong className="text-slate-700 font-extrabold uppercase">Vercel Deploy</strong></span>
          </div>
          <div>
            <span>Status: <strong className="text-emerald-600 font-extrabold">RLS Simulated Environment</strong></span>
          </div>
        </div>
      </footer>

      {/* Mobile Drawer menu backdrop and drawer */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-72 bg-white h-full p-6 animate-in slide-in-from-left duration-200 flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="bg-[--color-brand-primary-container] h-9 w-9 rounded-xl flex items-center justify-center text-white">
                <Plus className="h-5 w-5" />
              </div>
              <span className="font-bold text-slate-900 text-md">Titicaca CleanTech</span>
            </div>
            
            {/* Nav content inside mobile menu */}
            <nav className="flex flex-col gap-1.5 flex-grow">
              {['dashboard', 'analytics', 'reports', 'map'].map((tab) => (
                <button
                  id={`mobile-nav-item-${tab}`}
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setMobileMenuOpen(false);
                  }}
                  className={`capitalize px-4 py-2.5 rounded-xl font-bold text-xs text-left transition-colors ${
                    activeTab === tab
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab} view
                </button>
              ))}
              <button
                id="mobile-nav-item-settings"
                onClick={() => {
                  setActiveTab('settings');
                  setMobileMenuOpen(false);
                }}
                className={`capitalize px-4 py-2.5 rounded-xl font-bold text-xs text-left transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Security Config (RLS)
              </button>
            </nav>

            {/* Logout Mobile */}
            <button
              id="mobile-btn-logout"
              onClick={onLogout}
              className="w-full py-2 bg-rose-50 border border-rose-100 text-rose-700 font-bold rounded-xl text-xs"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Floating Modal for Report Data details */}
      {selectedReport && (
        <ReportDetailModal 
          report={selectedReport} 
          onClose={() => setSelectedReport(null)}
          onUpdateStatus={handleUpdateReportStatus}
        />
      )}

      {/* Floating Modal for creating reports */}
      {createReportOpen && (
        <CreateReportModal 
          currentUser={currentUser} 
          onClose={() => setCreateReportOpen(false)}
          onSubmit={handleCreateReport}
        />
      )}
    </div>
  );
};
