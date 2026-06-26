import { useApp } from '../../store/AppContext';

export default function AnalyticsView() {
  const { clients, getSoldTotal } = useApp();

  const bases = [...new Set(clients.map(c => c.base))];
  const baseStats = bases.map(b => {
    const bc = clients.filter(c => c.base === b);
    return { base: b, clients: bc.length, revenue: bc.reduce((s, c) => s + c.amountPaid, 0), sold: bc.reduce((s, c) => s + getSoldTotal(c), 0), trips: bc.reduce((s, c) => s + c.trips.length, 0) };
  }).sort((a, b) => b.revenue - a.revenue);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const monthlyRevenue = [1850, 2100, 1950, 2300, 2450, 2200, clients.reduce((s, c) => s + c.amountPaid, 0)];
  const maxRev = Math.max(...monthlyRevenue);

  const subTypes = [
    { type: 'Premium ($250)', count: clients.filter(c => c.subscriptionType === 'premium').length, color: 'bg-sw-blue' },
    { type: 'Single Month ($300)', count: clients.filter(c => c.subscriptionType === 'single_month').length, color: 'bg-purple-500' },
    { type: 'TAP Retainer ($75)', count: clients.filter(c => c.subscriptionType === 'tap_retainer').length, color: 'bg-amber-500' },
    { type: 'Assisted ($75)', count: clients.filter(c => c.subscriptionType === 'assisted').length, color: 'bg-emerald-500' },
  ];
  const totalSubs = subTypes.reduce((s, t) => s + t.count, 0);

  const topPerformers = [...clients].sort((a, b) => getSoldTotal(b) - getSoldTotal(a)).slice(0, 5);

  return (
    <div>
      <div className="mb-8 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📈 Analytics</h1>
        <p className="text-sm text-gray-400 mt-1">Business intelligence & performance metrics</p>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 anim-fade-up delay-100">
        <h2 className="text-sm font-bold text-gray-900 mb-5">Monthly Revenue Trend</h2>
        <div className="flex items-end gap-3 h-48">
          {months.map((m, i) => (
            <div key={m} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-gray-600">${(monthlyRevenue[i] / 1000).toFixed(1)}k</span>
              <div className="w-full bg-gray-100 rounded-t-lg relative overflow-hidden" style={{ height: '100%' }}>
                <div
                  className={`absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-1000 ease-out ${i === months.length - 1 ? 'bg-gradient-to-t from-sw-blue to-sw-light' : 'bg-gradient-to-t from-gray-300 to-gray-200'}`}
                  style={{ height: `${(monthlyRevenue[i] / maxRev) * 100}%`, transitionDelay: `${i * 100}ms` }}
                />
              </div>
              <span className={`text-[10px] font-semibold ${i === months.length - 1 ? 'text-sw-blue' : 'text-gray-400'}`}>{m}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Subscription Mix */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-200">
          <h2 className="text-sm font-bold text-gray-900 mb-5">Subscription Breakdown</h2>
          <div className="space-y-4">
            {subTypes.map((s, i) => (
              <div key={i} className="anim-slide-up" style={{ animationDelay: `${300 + i * 80}ms` }}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 font-medium">{s.type}</span>
                  <span className="font-bold text-gray-900">{s.count} <span className="text-gray-300 font-normal">({totalSubs > 0 ? Math.round((s.count / totalSubs) * 100) : 0}%)</span></span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${s.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${totalSubs > 0 ? (s.count / totalSubs) * 100 : 0}%`, transitionDelay: `${400 + i * 100}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Base Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-300">
          <h2 className="text-sm font-bold text-gray-900 mb-5">Revenue by Base</h2>
          <div className="space-y-3">
            {baseStats.map((b, i) => (
              <div key={b.base} className="flex items-center gap-3 anim-slide-up" style={{ animationDelay: `${400 + i * 60}ms` }}>
                <span className="text-xs font-black text-gray-300 w-5">#{i + 1}</span>
                <div className="w-10 h-10 rounded-xl bg-sw-blue/5 flex items-center justify-center text-xs font-black text-sw-blue">{b.base}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="font-semibold text-gray-800">{b.clients} clients</span>
                    <span className="font-bold text-sw-blue">${b.revenue.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sw-blue to-sw-yellow rounded-full transition-all duration-1000" style={{ width: `${baseStats[0]?.revenue > 0 ? (b.revenue / baseStats[0].revenue) * 100 : 0}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top performers */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-400">
        <h2 className="text-sm font-bold text-gray-900 mb-5">🏆 Top Sellers This Month</h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {topPerformers.map((c, i) => (
            <div key={c.id} className="text-center anim-fade-scale" style={{ animationDelay: `${600 + i * 100}ms` }}>
              <div className={`w-14 h-14 rounded-2xl mx-auto mb-2 flex items-center justify-center text-2xl ${i === 0 ? 'bg-sw-yellow/20 ring-2 ring-sw-yellow shadow-lg shadow-sw-yellow/20' : 'bg-gray-50'}`}>{c.avatar}</div>
              <p className="text-xs font-bold text-gray-900">{c.cwaName}</p>
              <p className="text-[10px] text-gray-400">{c.base}</p>
              <p className="text-sm font-black text-sw-blue mt-1">${getSoldTotal(c)}</p>
              <p className="text-[9px] text-gray-300">{c.trips.filter(t => t.status === 'sold').length} trips</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
