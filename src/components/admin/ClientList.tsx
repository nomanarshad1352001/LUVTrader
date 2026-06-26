import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { ClientStatus } from '../../types';
import Badge from '../ui/Badge';
import ClientDetail from './ClientDetail';

export default function ClientList() {
  const { clients, getSoldTotal, getBalance, updateClientStatus, addPendingEmail, addToast, currentRole } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [showTapModal, setShowTapModal] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filtered = clients.filter(c => {
    const m = c.cwaName.toLowerCase().includes(search.toLowerCase())
      || c.legalName.toLowerCase().includes(search.toLowerCase())
      || c.employeeNumber.toLowerCase().includes(search.toLowerCase())
      || c.base.toLowerCase().includes(search.toLowerCase());
    return m && (statusFilter === 'all' || c.status === statusFilter);
  });

  const handleTapBlast = () => {
    const eligible = clients.filter(c => c.status === 'active' && c.subscriptionType === 'premium');
    eligible.forEach(c => {
      addPendingEmail({
        id: 'pe-tap-' + c.id + '-' + Date.now(), clientId: c.id, clientName: c.cwaName, type: 'tap_offer',
        subject: 'TAP Retainer Offer — LUVTrader',
        body: `Hi ${c.cwaName},\n\nConsidering TAP? Lock in your spot with our $75/mo retainer plan.\n\nA Clear Board Is a Happy Board ✈️\n— LUVTrader`,
        createdAt: new Date().toISOString(),
      });
    });
    addToast({ message: `TAP offer queued for ${eligible.length} clients`, type: 'success' });
    setShowTapModal(false);
  };

  if (selectedClientId) {
    const client = clients.find(c => c.id === selectedClientId);
    if (client) return <ClientDetail client={client} onBack={() => setSelectedClientId(null)} />;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 anim-fade-up">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Clients</h1>
          <p className="text-sm text-gray-400 mt-1">{clients.length} total · {filtered.length} shown</p>
        </div>
        {currentRole === 'admin' && (
          <div className="flex gap-2">
            <button onClick={() => setShowTapModal(true)} className="flex items-center gap-2 bg-sw-yellow hover:bg-sw-gold text-sw-blue px-4 py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-sw-yellow/20">
              📨 TAP Blast
            </button>
            <button className="flex items-center gap-2 bg-sw-blue hover:bg-sw-light text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-sw-blue/20">
              ＋ Add Client
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5 anim-fade-up delay-100">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
          <input type="text" placeholder="Search name, ID, or base..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sw-blue/20 focus:border-sw-blue bg-white hover:border-gray-300 transition-all" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none bg-white appearance-none cursor-pointer font-medium hover:border-gray-300 transition-all">
          <option value="all">All Status</option>
          <option value="active">Active</option><option value="paused">Paused</option>
          <option value="single_month">Single Month</option><option value="tap">TAP</option>
          <option value="tap_retainer">TAP Retainer</option><option value="assisted">Assisted</option>
        </select>
        <div className="flex bg-gray-100 rounded-xl p-0.5">
          <button onClick={() => setViewMode('table')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === 'table' ? 'bg-white shadow-sm text-sw-blue' : 'text-gray-400'}`}>☰</button>
          <button onClick={() => setViewMode('grid')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-sw-blue' : 'text-gray-400'}`}>▦</button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c, i) => {
            const sold = getSoldTotal(c);
            const bal = getBalance(c);
            return (
              <div key={c.id} onClick={() => setSelectedClientId(c.id)}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-xl hover:shadow-sw-blue/5 hover:-translate-y-1 cursor-pointer transition-all duration-300 anim-fade-scale"
                style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-sw-blue/5 flex items-center justify-center text-xl">{c.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{c.cwaName}</p>
                    <p className="text-[10px] text-gray-400">{c.employeeNumber} · {c.base}</p>
                  </div>
                  <Badge variant={c.status} />
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-[9px] text-gray-400">Est</p><p className="text-xs font-bold text-gray-800">${c.monthlyEstimate}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-[9px] text-gray-400">Sold</p><p className="text-xs font-bold text-purple-600">${sold}</p>
                  </div>
                  <div className={`${bal >= 0 ? 'bg-blue-50' : 'bg-red-50'} rounded-lg p-2 text-center`}>
                    <p className="text-[9px] text-gray-400">Bal</p><p className={`text-xs font-bold ${bal >= 0 ? 'text-sw-blue' : 'text-red-600'}`}>{bal >= 0 ? '+' : ''}${bal}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400">✈️ {c.trips.filter(t => t.status === 'sold').length}s / {c.trips.filter(t => t.status === 'active').length}a</span>
                  <div className="flex gap-0.5">{Array.from({ length: c.satisfaction }, (_, i) => <span key={i} className="text-[8px]">⭐</span>)}</div>
                  {c.flags.filter(f => !f.resolved).length > 0 && <span className="text-[10px] text-red-500 font-bold">⚠️ {c.flags.filter(f => !f.resolved).length}</span>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden anim-fade-up delay-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  {['Client', 'Base', 'Status', 'Plan', 'Estimate', 'Paid', 'Sold', 'Balance', 'Trips', 'Rating', 'Flags'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((c, i) => {
                  const sold = getSoldTotal(c);
                  const bal = getBalance(c);
                  const flags = c.flags.filter(f => !f.resolved);
                  return (
                    <tr key={c.id} onClick={() => setSelectedClientId(c.id)}
                      className="hover:bg-sw-blue/[0.02] cursor-pointer transition-all group anim-slide-up" style={{ animationDelay: `${200 + i * 40}ms` }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg group-hover:scale-110 transition-transform">{c.avatar}</span>
                          <div><p className="text-xs font-bold text-gray-900">{c.cwaName}</p><p className="text-[10px] text-gray-400">{c.employeeNumber}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-gray-600">{c.base}</td>
                      <td className="px-4 py-3">
                        {currentRole === 'admin' ? (
                          <select value={c.status} onClick={e => e.stopPropagation()} onChange={e => { e.stopPropagation(); updateClientStatus(c.id, e.target.value as ClientStatus); }}
                            className="text-[10px] font-bold rounded-full px-2 py-0.5 border border-gray-200 cursor-pointer focus:outline-none bg-transparent">
                            {['active','paused','single_month','tap','tap_retainer','assisted','cancelled'].map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                          </select>
                        ) : <Badge variant={c.status} />}
                      </td>
                      <td className="px-4 py-3"><Badge variant="premium" label={c.subscriptionType === 'premium' ? '$250' : c.subscriptionType === 'single_month' ? '$300' : '$75'} /></td>
                      <td className="px-4 py-3 text-xs font-medium text-gray-600">${c.monthlyEstimate}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-emerald-600">${c.amountPaid}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-purple-600">${sold}</td>
                      <td className="px-4 py-3"><span className={`text-xs font-black ${bal >= 0 ? 'text-sw-blue' : 'text-red-600'}`}>{bal >= 0 ? '+' : ''}${bal}</span></td>
                      <td className="px-4 py-3 text-[10px] text-gray-400">{c.trips.filter(t => t.status === 'sold').length}s/{c.trips.filter(t => t.status === 'active').length}a</td>
                      <td className="px-4 py-3"><div className="flex gap-0">{Array.from({ length: c.satisfaction }).map((_, j) => <span key={j} className="text-[8px]">⭐</span>)}</div></td>
                      <td className="px-4 py-3">{flags.length > 0 ? <span className="text-xs font-bold text-red-500">⚠️ {flags.length}</span> : <span className="text-[10px] text-gray-200">—</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAP Modal */}
      {showTapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowTapModal(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade-in" />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 anim-fade-scale" onClick={e => e.stopPropagation()}>
            <div className="text-center mb-4">
              <span className="text-4xl mb-2 block">📨</span>
              <h3 className="text-lg font-black text-gray-900">TAP Blast</h3>
              <p className="text-sm text-gray-500 mt-2">Queue TAP Retainer offers to {clients.filter(c => c.status === 'active' && c.subscriptionType === 'premium').length} eligible clients?</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowTapModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
              <button onClick={handleTapBlast} className="flex-1 py-2.5 rounded-xl bg-sw-blue text-white text-sm font-bold hover:bg-sw-light transition-all hover:scale-[1.02]">Queue All</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
