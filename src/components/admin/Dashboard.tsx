import { useApp } from '../../store/AppContext';
import Badge from '../ui/Badge';
import { recentActivities } from '../../data/dummyData';

export default function Dashboard() {
  const { clients, getSoldTotal, pendingEmails } = useApp();

  const activeClients = clients.filter(c => ['active', 'assisted', 'single_month'].includes(c.status));
  const tapClients = clients.filter(c => c.status === 'tap' || c.status === 'tap_retainer');
  const pausedClients = clients.filter(c => c.status === 'paused');
  const totalEstimates = clients.reduce((s, c) => s + c.monthlyEstimate, 0);
  const totalPaid = clients.reduce((s, c) => s + c.amountPaid, 0);
  const totalSold = clients.reduce((s, c) => s + getSoldTotal(c), 0);
  const totalBalance = totalPaid - totalSold;
  const totalTrips = clients.reduce((s, c) => s + c.trips.length, 0);
  const soldTrips = clients.reduce((s, c) => s + c.trips.filter(t => t.status === 'sold').length, 0);
  const activeTrips = clients.reduce((s, c) => s + c.trips.filter(t => t.status === 'active').length, 0);
  const unresolvedFlags = clients.reduce((s, c) => s + c.flags.filter(f => !f.resolved).length, 0);
  const avgSatisfaction = (clients.reduce((s, c) => s + c.satisfaction, 0) / clients.length).toFixed(1);
  const totalLTV = clients.reduce((s, c) => s + c.lifetimeValue, 0);
  const collectionRate = totalEstimates > 0 ? Math.round((totalPaid / totalEstimates) * 100) : 0;
  const clearRate = totalTrips > 0 ? Math.round((soldTrips / totalTrips) * 100) : 0;

  const stats = [
    { label: 'Active Clients', value: activeClients.length.toString(), icon: '👥', gradient: 'from-emerald-500 to-teal-600', change: '+2 this month', up: true },
    { label: 'Monthly Revenue', value: `$${totalPaid.toLocaleString()}`, icon: '💰', gradient: 'from-sw-blue to-indigo-600', change: `${collectionRate}% collected`, up: true },
    { label: 'Trips Cleared', value: `${soldTrips}/${totalTrips}`, icon: '✈️', gradient: 'from-purple-500 to-pink-600', change: `${clearRate}% clear rate`, up: true },
    { label: 'Total Sales', value: `$${totalSold.toLocaleString()}`, icon: '📈', gradient: 'from-amber-500 to-orange-600', change: `${soldTrips} trips sold`, up: true },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8 anim-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-400 mt-1">July 2026 — A Clear Board Is a Happy Board ✈️</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-400">Live Data</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-sw-blue/5 hover:-translate-y-1 transition-all duration-500 cursor-default anim-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {s.icon}
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <span className="text-[10px] font-bold">{s.up ? '↑' : '↓'}</span>
                <span className="text-[10px] font-semibold text-gray-400">{s.change}</span>
              </div>
            </div>
            <p className="text-2xl font-black text-gray-900 anim-count" style={{ animationDelay: `${400 + i * 100}ms` }}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Financial Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-300">
          <h2 className="text-sm font-bold text-gray-900 mb-5 flex items-center gap-2">💰 Financial Overview</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Estimated', val: `$${totalEstimates.toLocaleString()}`, bg: 'bg-gray-50', color: 'text-gray-800' },
              { label: 'Collected', val: `$${totalPaid.toLocaleString()}`, bg: 'bg-emerald-50', color: 'text-emerald-700' },
              { label: 'Sold Value', val: `$${totalSold.toLocaleString()}`, bg: 'bg-purple-50', color: 'text-purple-700' },
              { label: 'Net Balance', val: `${totalBalance >= 0 ? '+' : '-'}$${Math.abs(totalBalance).toLocaleString()}`, bg: totalBalance >= 0 ? 'bg-blue-50' : 'bg-red-50', color: totalBalance >= 0 ? 'text-sw-blue' : 'text-red-600' },
            ].map((c, i) => (
              <div key={i} className={`${c.bg} rounded-xl p-3 anim-fade-scale`} style={{ animationDelay: `${600 + i * 80}ms` }}>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-0.5">{c.label}</p>
                <p className={`text-lg font-black ${c.color}`}>{c.val}</p>
              </div>
            ))}
          </div>

          {/* Trip Progress Bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-600">Board Clear Progress</span>
              <span className="text-xs font-black text-sw-blue">{clearRate}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-sw-blue via-sw-light to-sw-yellow rounded-full transition-all duration-1000 ease-out" style={{ width: `${clearRate}%` }} />
            </div>
            <div className="flex gap-4 mt-2 text-[10px] text-gray-400 font-medium">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sw-blue" /> {soldTrips} Sold</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-200" /> {activeTrips} Pending</span>
            </div>
          </div>

          {/* Client breakdown */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="active" label={`${activeClients.length} Active`} />
            <Badge variant="tap_retainer" label={`${tapClients.length} TAP`} />
            <Badge variant="paused" label={`${pausedClients.length} Paused`} />
            <Badge variant="assisted" label={`${clients.filter(c => c.status === 'assisted').length} Assisted`} />
          </div>
        </div>

        {/* Quick Stats Panel */}
        <div className="space-y-4 anim-fade-up delay-400">
          {/* Alerts */}
          {(unresolvedFlags > 0 || pendingEmails.length > 0) && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-100">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">⚡ Attention</h3>
              <div className="space-y-2">
                {unresolvedFlags > 0 && (
                  <div className="flex items-center gap-3 bg-red-50 rounded-xl px-3 py-2.5">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs font-semibold text-red-700">{unresolvedFlags} unresolved flag{unresolvedFlags > 1 ? 's' : ''}</span>
                  </div>
                )}
                {pendingEmails.length > 0 && (
                  <div className="flex items-center gap-3 bg-amber-50 rounded-xl px-3 py-2.5">
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                    <span className="text-xs font-semibold text-amber-700">{pendingEmails.length} email{pendingEmails.length > 1 ? 's' : ''} pending</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Metrics */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">⭐ Quick Metrics</h3>
            <div className="space-y-3">
              {[
                { label: 'Avg Satisfaction', value: `${avgSatisfaction}/5`, icon: '⭐' },
                { label: 'Lifetime Value', value: `$${totalLTV.toLocaleString()}`, icon: '💎' },
                { label: 'Collection Rate', value: `${collectionRate}%`, icon: '📊' },
                { label: 'Avg Monthly', value: `$${Math.round(totalEstimates / clients.length)}`, icon: '💵' },
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 flex items-center gap-2"><span>{m.icon}</span>{m.label}</span>
                  <span className="text-xs font-bold text-gray-800">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-500">
          <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">🕐 Recent Activity</h2>
          <div className="space-y-3">
            {recentActivities.slice(0, 6).map((a, i) => (
              <div key={a.id} className="flex items-start gap-3 anim-slide-up" style={{ animationDelay: `${700 + i * 80}ms` }}>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-sm flex-shrink-0">{a.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700 leading-snug">{a.text}</p>
                  <p className="text-[10px] text-gray-300 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Clients */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-600">
          <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">🏆 Top Clients by LTV</h2>
          <div className="space-y-2.5">
            {[...clients].sort((a, b) => b.lifetimeValue - a.lifetimeValue).slice(0, 6).map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 anim-slide-up" style={{ animationDelay: `${800 + i * 80}ms` }}>
                <span className="text-xs font-black text-gray-300 w-4">#{i + 1}</span>
                <div className="w-8 h-8 rounded-full bg-sw-blue/5 flex items-center justify-center text-base">{c.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800">{c.cwaName}</p>
                  <p className="text-[10px] text-gray-400">{c.base} · {c.monthsActive}mo</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-sw-blue">${c.lifetimeValue.toLocaleString()}</p>
                  <div className="flex gap-0.5">{'⭐'.repeat(c.satisfaction)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
