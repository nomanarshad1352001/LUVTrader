import { useApp } from '../../store/AppContext';
import { UserRole } from '../../types';

interface SidebarProps {
  activeView: string;
  setActiveView: (v: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

export default function Sidebar({ activeView, setActiveView, collapsed, setCollapsed }: SidebarProps) {
  const { currentRole, setCurrentRole, pendingEmails, clients, setPage } = useApp();
  const unresolvedFlags = clients.reduce((s, c) => s + c.flags.filter(f => !f.resolved).length, 0);

  const adminNav = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', badge: 0 },
    { id: 'clients', label: 'All Clients', icon: '👥', badge: 0 },
    { id: 'operations', label: 'Operations', icon: '📋', badge: 0 },
    { id: 'analytics', label: 'Analytics', icon: '📈', badge: 0 },
    { id: 'calendar', label: 'Calendar', icon: '📅', badge: 0 },
    { id: 'emails', label: 'Email Queue', icon: '📧', badge: pendingEmails.length },
    { id: 'flags', label: 'Flags & Alerts', icon: '🚩', badge: unresolvedFlags },
    { id: 'settings', label: 'Settings', icon: '⚙️', badge: 0 },
  ];

  const opsNav = [
    { id: 'operations', label: 'Operations', icon: '📋', badge: 0 },
    { id: 'clients', label: 'Client List', icon: '👥', badge: 0 },
    { id: 'calendar', label: 'Calendar', icon: '📅', badge: 0 },
    { id: 'flags', label: 'Flags', icon: '🚩', badge: unresolvedFlags },
  ];

  const nav = currentRole === 'admin' ? adminNav : opsNav;

  return (
    <aside className={`bg-gradient-to-b from-sw-blue via-sw-blue to-sw-dark text-white flex flex-col transition-all duration-500 ${collapsed ? 'w-[68px]' : 'w-[250px]'} min-h-screen`}>
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-white/8">
        <div className="w-9 h-9 bg-sw-yellow rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-sw-yellow/20 hover:scale-110 transition-transform cursor-pointer" onClick={() => setPage('landing')}>
          <span className="text-lg">✈️</span>
        </div>
        {!collapsed && (
          <div className="anim-fade-in">
            <h1 className="font-extrabold text-sm tracking-tight">LUVTrader</h1>
            <p className="text-[8px] text-sw-yellow font-bold tracking-[0.15em]">CLEAR BOARD = HAPPY BOARD</p>
          </div>
        )}
      </div>

      {/* Role Switcher */}
      {!collapsed && (
        <div className="px-3 py-3 border-b border-white/8 anim-fade-in">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-1.5 block">View As</label>
          <select
            value={currentRole}
            onChange={e => setCurrentRole(e.target.value as UserRole)}
            className="w-full bg-white/8 text-white text-xs rounded-lg px-3 py-2 appearance-none cursor-pointer border border-white/10 hover:bg-white/12 transition-colors focus:outline-none"
          >
            <option value="admin" className="text-gray-900">👑 Admin (Owner)</option>
            <option value="operations" className="text-gray-900">⚙️ Operations</option>
            <option value="client" className="text-gray-900">👩‍✈️ Client Portal</option>
          </select>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {nav.map((item, i) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 text-sm font-medium group anim-slide-up`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className={`text-base transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span className={`flex-1 text-left transition-colors ${isActive ? 'text-white font-semibold' : 'text-white/60 group-hover:text-white/90'}`}>
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span className="bg-sw-red text-white text-[9px] font-black rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-lg shadow-sw-red/30">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {isActive && <div className="absolute left-0 w-1 h-6 bg-sw-yellow rounded-r-full" />}
            </button>
          );
        })}
      </nav>

      {/* Online indicator & Sign Out */}
      {!collapsed && (
        <div className="px-3 py-3 border-t border-white/8 space-y-2">
          <div className="flex items-center gap-2 text-xs text-white/40 px-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/30" />
            <span>System Online</span>
          </div>
          <button
            onClick={() => setPage('landing')}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-red-500/20 transition-all group"
          >
            <span className="text-base group-hover:scale-110 transition-transform">🚪</span>
            <span>Sign Out</span>
          </button>
        </div>
      )}

      {collapsed && (
        <button
          onClick={() => setPage('landing')}
          className="p-3 border-t border-white/8 text-white/30 hover:text-red-400 text-lg flex items-center justify-center transition-all hover:bg-red-500/10"
          title="Sign Out"
        >
          🚪
        </button>
      )}

      <button onClick={() => setCollapsed(!collapsed)} className="p-3 border-t border-white/8 text-white/30 hover:text-white/60 text-xs flex items-center justify-center gap-2 transition-all hover:bg-white/5">
        {collapsed ? '→' : '← Collapse'}
      </button>
    </aside>
  );
}
