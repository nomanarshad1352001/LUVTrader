import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';
import { format } from 'date-fns';

export default function OperationsView() {
  const { clients, markTripSold, addNote, getSoldTotal, getBalance, addToast, currentRole } = useApp();
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [sellModal, setSellModal] = useState<{ cId: string; tId: string } | null>(null);
  const [sellAmt, setSellAmt] = useState('');
  const [noteModal, setNoteModal] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');

  const active = clients.filter(c => ['active', 'assisted', 'single_month'].includes(c.status));
  const filtered = active.filter(c => {
    const m = c.cwaName.toLowerCase().includes(search.toLowerCase()) || c.base.toLowerCase().includes(search.toLowerCase());
    return m && (groupFilter === 'all' || c.rotationGroup === groupFilter);
  });

  const totalActive = filtered.reduce((s, c) => s + c.trips.filter(t => t.status === 'active').length, 0);
  const totalSold = filtered.reduce((s, c) => s + c.trips.filter(t => t.status === 'sold').length, 0);

  const tripLabels: Record<string, string> = { reserve_block: 'RES', '2_day': '2D', '3_day': '3D', '4_day': '4D', day_trip: 'DT', overnight: 'ON' };

  return (
    <div>
      <div className="mb-6 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Operations Board</h1>
        <p className="text-sm text-gray-400 mt-1">{filtered.length} clients · {totalActive} pending · {totalSold} sold</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 anim-fade-up delay-100">
        {[
          { label: 'Clients', val: filtered.length, icon: '👥' },
          { label: 'Pending', val: totalActive, icon: '⏳' },
          { label: 'Sold', val: totalSold, icon: '✅' },
          { label: 'Revenue', val: `$${filtered.reduce((s, c) => s + getSoldTotal(c), 0).toLocaleString()}`, icon: '💰' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100 anim-fade-scale" style={{ animationDelay: `${i * 60}ms` }}>
            <p className="text-[10px] text-gray-400 flex items-center gap-1"><span>{s.icon}</span>{s.label}</p>
            <p className="text-xl font-black text-gray-900 mt-0.5">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-4 anim-fade-up delay-200">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sw-blue/20 bg-white" />
        </div>
        <select value={groupFilter} onChange={e => setGroupFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white appearance-none cursor-pointer font-medium">
          <option value="all">All Groups</option>
          {['A','B','C','D'].map(g => <option key={g} value={g}>Group {g}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((c, i) => {
          const isExp = expanded === c.id;
          const sold = getSoldTotal(c);
          const bal = getBalance(c);
          const flags = c.flags.filter(f => !f.resolved);
          return (
            <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden anim-slide-up" style={{ animationDelay: `${200 + i * 50}ms` }}>
              <div onClick={() => setExpanded(isExp ? null : c.id)}
                className="flex items-center gap-3 px-5 py-4 cursor-pointer hover:bg-gray-50/50 transition-all group">
                <span className={`transition-transform duration-300 text-xs text-gray-300 ${isExp ? 'rotate-90' : ''}`}>▶</span>
                <span className="text-lg group-hover:scale-110 transition-transform">{c.avatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-gray-900">{c.cwaName}</span>
                    <Badge variant={c.status} />
                    <span className="text-[10px] text-gray-300">{c.base} · G{c.rotationGroup}</span>
                    {flags.length > 0 && <span className="text-[10px] text-red-500 font-bold">⚠️{flags.length}</span>}
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-xs">
                  <span className="text-gray-400">✈️ {c.trips.filter(t => t.status === 'active').length}a/{c.trips.filter(t => t.status === 'sold').length}s</span>
                  <span className={`font-bold ${bal >= 0 ? 'text-sw-blue' : 'text-red-600'}`}>{bal >= 0 ? '+' : ''}${bal}</span>
                </div>
              </div>
              {isExp && (
                <div className="border-t border-gray-100 anim-fade-up">
                  <div className="px-5 py-2.5 bg-gray-50 flex flex-wrap gap-4 text-[10px] text-gray-400">
                    <span>📧 {c.email}</span><span>📱 {c.phone}</span><span>💳 {c.paymentMethod}: {c.paymentHandle}</span>
                    <span>💰 Est:${c.monthlyEstimate} Paid:${c.amountPaid} Sold:${sold}</span>
                  </div>
                  <div className="px-5 py-3 space-y-1.5">
                    {c.trips.map(t => (
                      <div key={t.id} className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm ${t.status === 'sold' ? 'bg-emerald-50/40' : 'bg-gray-50'}`}>
                        <div className={`w-2 h-2 rounded-full ${t.status === 'sold' ? 'bg-emerald-500' : 'bg-sw-blue animate-pulse'}`} />
                        <span className="font-medium text-gray-700 text-xs">{format(new Date(t.startDate), 'MMM d')}–{format(new Date(t.endDate), 'd')}</span>
                        <Badge variant="info" label={tripLabels[t.tripType]} />
                        {t.sale ? <span className="text-emerald-600 font-bold ml-auto text-xs">${t.sale.amount}</span> : (
                          <button onClick={e => { e.stopPropagation(); setSellModal({ cId: c.id, tId: t.id }); setSellAmt(''); }}
                            className="ml-auto text-[10px] font-bold bg-sw-blue text-white px-3 py-1 rounded-lg hover:bg-sw-light transition-all">Sell</button>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-3">
                    {c.notes.length > 0 && <span className="flex-1 text-[10px] text-gray-400 italic truncate">Latest: {c.notes[c.notes.length - 1].content}</span>}
                    <button onClick={() => { setNoteModal(c.id); setNoteText(''); }} className="text-[10px] font-bold text-sw-blue hover:text-sw-light transition-colors">📝 Note</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Modal isOpen={!!sellModal} onClose={() => setSellModal(null)} title="✈️ Sell Trip" size="sm">
        <div className="space-y-4">
          <input type="number" value={sellAmt} onChange={e => setSellAmt(e.target.value)} placeholder="$0.00" autoFocus
            className="w-full text-2xl font-black text-center border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-sw-blue/20" />
          <div className="flex gap-3">
            <button onClick={() => setSellModal(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50">Cancel</button>
            <button onClick={() => { if (sellModal && sellAmt) { markTripSold(sellModal.cId, sellModal.tId, parseFloat(sellAmt)); setSellModal(null); setSellAmt(''); } }}
              disabled={!sellAmt || parseFloat(sellAmt) <= 0} className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 disabled:opacity-30 transition-all">Confirm ✓</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!noteModal} onClose={() => setNoteModal(null)} title="📝 Add Note" size="sm">
        <div className="space-y-4">
          <textarea value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Write a note..." rows={3} autoFocus
            className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sw-blue/20 resize-none" />
          <div className="flex gap-3">
            <button onClick={() => setNoteModal(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-500">Cancel</button>
            <button onClick={() => { if (noteModal && noteText.trim()) { addNote(noteModal, { author: currentRole === 'admin' ? 'Admin' : 'Ops', content: noteText.trim(), createdAt: new Date().toISOString() }); setNoteModal(null); addToast({ message: 'Note added', type: 'success' }); } }}
              disabled={!noteText.trim()} className="flex-1 py-2.5 rounded-xl bg-sw-blue text-white text-sm font-bold disabled:opacity-30 transition-all">Add Note</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
