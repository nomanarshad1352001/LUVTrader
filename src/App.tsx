import { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import LandingPage from './components/landing/LandingPage';
import LoginPage from './components/landing/LoginPage';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/admin/Dashboard';
import ClientList from './components/admin/ClientList';
import OperationsView from './components/operations/OperationsView';
import EmailQueue from './components/admin/EmailQueue';
import FlagsView from './components/admin/FlagsView';
import AnalyticsView from './components/admin/AnalyticsView';
import CalendarView from './components/admin/CalendarView';
import SettingsView from './components/admin/SettingsView';
import ClientPortal from './components/client/ClientPortal';
import ToastContainer from './components/ui/ToastContainer';

function AppContent() {
  const { page, setPage, currentRole } = useApp();
  const [activeView, setActiveView] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (currentRole === 'operations' && activeView === 'dashboard') setActiveView('operations');
  }, [currentRole]);

  // Landing & Login
  if (page === 'landing') return <><LandingPage /><ToastContainer /></>;
  if (page === 'login') return <><LoginPage /><ToastContainer /></>;

  // Client Portal
  if (currentRole === 'client') return <><ClientPortal /><ToastContainer /></>;

  // CRM views
  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return currentRole === 'admin' ? <Dashboard /> : <OperationsView />;
      case 'clients': return <ClientList />;
      case 'operations': return <OperationsView />;
      case 'analytics': return <AnalyticsView />;
      case 'calendar': return <CalendarView />;
      case 'emails': return <EmailQueue />;
      case 'flags': return <FlagsView />;
      case 'settings': return <SettingsView />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar activeView={activeView} setActiveView={setActiveView} collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>

      {/* Mobile Overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade-in" onClick={() => setMobileMenu(false)} />
          <div className="relative w-[250px] h-full anim-slide-right">
            <Sidebar activeView={activeView} setActiveView={v => { setActiveView(v); setMobileMenu(false); }} collapsed={false} setCollapsed={() => {}} />
          </div>
          <button onClick={() => setMobileMenu(false)} className="absolute top-4 right-4 text-white bg-white/15 rounded-xl p-2.5 hover:bg-white/25 transition-colors">✕</button>
        </div>
      )}

      {/* Main */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-sw-blue to-sw-dark text-white shadow-xl sticky top-0 z-40">
          <button onClick={() => setMobileMenu(true)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">☰</button>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm">LUVTrader</span>
            <span className="text-[8px] text-sw-yellow font-bold uppercase tracking-widest">{currentRole}</span>
          </div>
          <button 
            onClick={() => setPage('landing')} 
            className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors text-white/60 hover:text-white"
            title="Sign Out"
          >
            🚪
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {renderView()}
        </div>
      </main>

      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
