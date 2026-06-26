import { useApp } from '../../store/AppContext';
import { format } from 'date-fns';

export default function ClientPortal() {
  const { clients, loggedInClientId, setLoggedInClientId, getSoldTotal, getBalance, setCurrentRole, setPage } = useApp();
  const client = clients.find(c => c.id === loggedInClientId);

  if (!client) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sw-dark via-sw-blue to-sw-light p-4">
      <div className="bg-white rounded-3xl p-10 text-center shadow-2xl anim-fade-scale">
        <span className="text-5xl block mb-4">✈️</span>
        <h1 className="text-xl font-black text-gray-900">LUVTrader</h1>
        <p className="text-sm text-gray-400 mt-2">No client selected. Switch to Admin view.</p>
      </div>
    </div>
  );

  const soldTotal = getSoldTotal(client);
  const balance = getBalance(client);
  const activeTrips = client.trips.filter(t => t.status === 'active');
  const soldTrips = client.trips.filter(t => t.status === 'sold');
  const tripLabels: Record<string, string> = { reserve_block: 'Reserve Block', '2_day': '2-Day Trip', '3_day': '3-Day Trip', '4_day': '4-Day Trip', day_trip: 'Day Trip', overnight: 'Overnight' };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-sw-blue to-sw-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-3xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sw-yellow rounded-xl flex items-center justify-center shadow-lg shadow-sw-yellow/20 anim-bounce-soft">
              <span className="text-xl">✈️</span>
            </div>
            <div>
              <h1 className="font-extrabold text-base">LUVTrader</h1>
              <p className="text-[8px] text-sw-yellow font-bold tracking-[0.2em]">CLIENT PORTAL</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select value={loggedInClientId} onChange={e => setLoggedInClientId(e.target.value)}
              className="bg-white/10 text-white text-[10px] rounded-lg pl-2 pr-5 py-1.5 appearance-none border border-white/10 focus:outline-none">
              {clients.map(c => <option key={c.id} value={c.id} className="text-gray-900">{c.cwaName}</option>)}
            </select>
            <button onClick={() => { setCurrentRole('admin'); }} className="text-white/40 hover:text-white transition-colors text-sm" title="Switch to Admin">⚙️</button>
            <button 
              onClick={() => setPage('landing')} 
              className="flex items-center gap-1.5 bg-white/10 hover:bg-red-500/30 border border-white/10 hover:border-red-400/30 text-white/70 hover:text-white px-2.5 py-1.5 rounded-lg transition-all text-[10px] font-semibold"
            >
              🚪 Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {/* Welcome */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sw-blue/5 flex items-center justify-center text-2xl">{client.avatar}</div>
            <div>
              <h2 className="text-lg font-black text-gray-900">Welcome, {client.cwaName.split(' ')[0]}! 👋</h2>
              <p className="text-[10px] text-gray-400">{client.base} · {client.employeeNumber} · Member for {client.monthsActive} months</p>
            </div>
          </div>
        </div>

        {/* Balance */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up delay-100">
          <h3 className="text-xs font-bold text-gray-900 mb-3 flex items-center gap-2">💰 Your Balance</h3>
          <div className="grid grid-cols-3 gap-3 mb-3">
            {[
              { label: 'Paid', val: `$${client.amountPaid}`, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Sold', val: `$${soldTotal}`, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Balance', val: `$${Math.abs(balance)}`, color: balance >= 0 ? 'text-sw-blue' : 'text-red-600', bg: balance >= 0 ? 'bg-blue-50' : 'bg-red-50' },
            ].map((c, i) => (
              <div key={i} className={`${c.bg} rounded-xl p-3 text-center anim-fade-scale`} style={{ animationDelay: `${200 + i * 100}ms` }}>
                <p className="text-[9px] text-gray-400 uppercase font-bold">{c.label}</p>
                <p className={`text-xl font-black ${c.color}`}>{c.val}</p>
              </div>
            ))}
          </div>
          {balance < 0 && (
            <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center anim-fade-up delay-300">
              <p className="text-[10px] text-red-600 font-semibold">Outstanding balance: <span className="font-black">${Math.abs(balance)}</span></p>
            </div>
          )}
          {balance > 0 && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-center anim-fade-up delay-300">
              <p className="text-[10px] text-sw-blue font-semibold">Credit of <span className="font-black">${balance}</span> will roll over ✓</p>
            </div>
          )}
        </div>

        {/* Board */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up delay-200">
          <h3 className="text-xs font-bold text-gray-900 mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2">✈️ Your Board</span>
            <span className="text-[10px] text-gray-300 font-normal">{soldTrips.length} sold / {activeTrips.length} pending</span>
          </h3>
          {client.trips.length === 0 ? (
            <div className="text-center py-10">
              <span className="text-4xl block mb-2">✈️</span>
              <p className="text-sm text-gray-300">No trips this month</p>
              {(client.status === 'tap' || client.status === 'tap_retainer') && <p className="text-[10px] text-amber-500 mt-1">You're on TAP — board reactivates when you return</p>}
            </div>
          ) : (
            <div className="space-y-2">
              {client.trips.map((trip, i) => (
                <div key={trip.id} className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all anim-slide-up ${trip.status === 'sold' ? 'bg-emerald-50/30 border-emerald-100' : 'bg-gray-50/50 border-gray-100'}`}
                  style={{ animationDelay: `${300 + i * 80}ms` }}>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${trip.status === 'sold' ? 'bg-emerald-100' : 'bg-sw-blue/10'}`}>
                    <span className="text-sm">{trip.status === 'sold' ? '✅' : '⏳'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800">{format(new Date(trip.startDate), 'MMM d')} — {format(new Date(trip.endDate), 'MMM d')}</p>
                    <p className="text-[10px] text-gray-400">{tripLabels[trip.tripType]}</p>
                  </div>
                  <div className="text-right">
                    {trip.sale ? (
                      <div>
                        <p className="text-sm font-black text-emerald-600">${trip.sale.amount}</p>
                        <p className="text-[9px] text-gray-300">Sold {format(new Date(trip.sale.dateSold), 'MMM d')}</p>
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-sw-blue bg-sw-blue/5 px-2 py-1 rounded-full">Pending</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up delay-300">
          <h3 className="text-xs font-bold text-gray-900 mb-3 flex items-center gap-2">💳 Send Payment</h3>
          <div className="space-y-2">
            {[
              { name: 'Venmo', handle: '@luvtrader', color: 'bg-[#008CFF]', hover: 'hover:bg-[#008CFF]/10' },
              { name: 'PayPal', handle: 'luvtrader@email.com', color: 'bg-[#0070BA]', hover: 'hover:bg-[#0070BA]/10' },
              { name: 'Zelle', handle: 'luvtrader@email.com', color: 'bg-[#6D1ED4]', hover: 'hover:bg-[#6D1ED4]/10' },
            ].map((p, i) => (
              <div key={i} className={`flex items-center gap-3 rounded-xl p-3 ${p.hover} transition-all cursor-pointer group anim-slide-up`} style={{ animationDelay: `${500 + i * 80}ms` }}>
                <div className={`w-9 h-9 ${p.color} rounded-lg flex items-center justify-center text-white font-black text-[10px]`}>{p.name[0]}</div>
                <div className="flex-1"><p className="text-sm font-bold text-gray-800">{p.name}</p><p className="text-[10px] text-gray-400">{p.handle}</p></div>
                <span className="text-gray-200 group-hover:text-gray-400 transition-colors text-xs">↗</span>
              </div>
            ))}
          </div>
        </div>

        {/* Messages */}
        {client.messages.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up delay-400">
            <h3 className="text-xs font-bold text-gray-900 mb-3 flex items-center gap-2">📧 Recent Messages</h3>
            <div className="space-y-2">
              {client.messages.slice(-3).reverse().map((m, i) => (
                <div key={m.id} className="bg-gray-50 rounded-xl p-3 anim-slide-up" style={{ animationDelay: `${600 + i * 60}ms` }}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-gray-800">{m.subject}</p>
                    <span className="text-[9px] text-gray-300">{format(new Date(m.sentAt), 'MMM d')}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 truncate">{m.preview}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center py-8 anim-fade-up delay-500">
          <p className="text-xs text-gray-300">✈️ A Clear Board Is a Happy Board</p>
          <p className="text-[10px] text-gray-200 mt-1">LUVTrader © 2026 · clients.luvtrader.com</p>
        </div>
      </main>
    </div>
  );
}
