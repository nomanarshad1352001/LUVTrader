import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { Client, ClientStatus } from '../../types';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';
import { format } from 'date-fns';

interface Props { client: Client; onBack: () => void; }

export default function ClientDetail({ client: init, onBack }: Props) {
  const { getClientById, updateClient, updateClientStatus, markTripSold, addNote, getSoldTotal, getBalance, resolveFlag, addPendingEmail, addToast, currentRole } = useApp();
  const client = getClientById(init.id) || init;
  const soldTotal = getSoldTotal(client);
  const balance = getBalance(client);
  const [editEst, setEditEst] = useState(false);
  const [newEst, setNewEst] = useState(client.monthlyEstimate.toString());
  const [newNote, setNewNote] = useState('');
  const [sellModal, setSellModal] = useState<string | null>(null);
  const [sellAmt, setSellAmt] = useState('');
  const [activeTab, setActiveTab] = useState<'trips' | 'notes' | 'messages' | 'history'>('trips');

  const handleSaveEst = () => {
    const est = parseFloat(newEst); if (isNaN(est)) return;
    updateClient(client.id, { monthlyEstimate: est }); setEditEst(false);
    addPendingEmail({ id: 'pe-est-' + Date.now(), clientId: client.id, clientName: client.cwaName, type: 'estimate', subject: 'Monthly Estimate — LUVTrader', body: `Hi ${client.cwaName},\n\nYour estimate for this month is $${est}.\n\nPlease send payment via ${client.paymentMethod}.\n\nA Clear Board Is a Happy Board ✈️`, createdAt: new Date().toISOString() });
    addToast({ message: 'Estimate updated — email queued', type: 'success' });
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    addNote(client.id, { author: currentRole === 'admin' ? 'Admin' : 'Operations', content: newNote.trim(), createdAt: new Date().toISOString() });
    setNewNote(''); addToast({ message: 'Note added', type: 'success' });
  };

  const handleSell = () => {
    if (!sellModal || !sellAmt) return;
    const amt = parseFloat(sellAmt); if (isNaN(amt) || amt <= 0) return;
    markTripSold(client.id, sellModal, amt); setSellModal(null); setSellAmt('');
  };

  const tripLabels: Record<string, string> = { reserve_block: 'Reserve', '2_day': '2-Day', '3_day': '3-Day', '4_day': '4-Day', day_trip: 'Day', overnight: 'Overnight' };

  return (
    <div className="anim-fade-up">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-400 hover:text-sw-blue transition-colors mb-5 group">
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Clients
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-80 flex-shrink-0 space-y-4">
          {/* Profile */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-scale">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-sw-blue/5 flex items-center justify-center text-3xl mx-auto mb-3">{client.avatar}</div>
              <h2 className="text-lg font-black text-gray-900">{client.cwaName}</h2>
              <p className="text-xs text-gray-400">{client.legalName}</p>
              <div className="flex justify-center gap-1 mt-2">{Array.from({ length: client.satisfaction }).map((_, i) => <span key={i}>⭐</span>)}</div>
            </div>
            <div className="space-y-2 text-xs text-gray-500">
              {[
                { icon: '🏷️', val: client.employeeNumber },
                { icon: '📍', val: `Base: ${client.base}` },
                { icon: '📧', val: client.email },
                { icon: '📱', val: client.phone },
                { icon: '💳', val: `${client.paymentMethod}: ${client.paymentHandle}` },
                { icon: '🔄', val: `Group ${client.rotationGroup}` },
                { icon: '📅', val: client.rtMonth ? `RT: ${client.rtMonth}` : 'No RT scheduled' },
                { icon: '⏳', val: `${client.monthsActive} months active` },
                { icon: '💎', val: `LTV: $${client.lifetimeValue.toLocaleString()}` },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2"><span>{r.icon}</span><span>{r.val}</span></div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
              <Badge variant={client.status} />
              <Badge variant="premium" label={client.subscriptionType.replace('_', ' ')} />
            </div>
            {currentRole === 'admin' && (
              <div className="mt-3">
                <select value={client.status} onChange={e => updateClientStatus(client.id, e.target.value as ClientStatus)}
                  className="w-full text-xs rounded-xl border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sw-blue/20">
                  {['active','paused','single_month','tap','tap_retainer','assisted','cancelled'].map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Financials */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-scale delay-100">
            <h3 className="text-xs font-bold text-gray-900 mb-3 flex items-center gap-2">💰 Financials</h3>
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Estimate</span>
                {editEst ? (
                  <div className="flex items-center gap-1">
                    <input type="number" value={newEst} onChange={e => setNewEst(e.target.value)} className="w-16 text-right text-xs border rounded px-1 py-0.5 focus:outline-none" autoFocus />
                    <button onClick={handleSaveEst} className="text-emerald-500 text-sm">✓</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-800">${client.monthlyEstimate}</span>
                    {currentRole === 'admin' && <button onClick={() => setEditEst(true)} className="text-gray-300 hover:text-sw-blue text-xs">✏️</button>}
                  </div>
                )}
              </div>
              <div className="flex justify-between text-xs"><span className="text-gray-400">Paid</span><span className="font-bold text-emerald-600">${client.amountPaid}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-400">Total Sold</span><span className="font-bold text-purple-600">${soldTotal}</span></div>
              <div className="border-t border-gray-100 pt-2 flex justify-between text-xs">
                <span className="text-gray-600 font-semibold">Balance</span>
                <span className={`font-black ${balance >= 0 ? 'text-sw-blue' : 'text-red-600'}`}>{balance >= 0 ? '+' : ''}${balance}</span>
              </div>
            </div>
          </div>

          {/* Flags */}
          {client.flags.filter(f => !f.resolved).length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-red-100 anim-fade-scale delay-200">
              <h3 className="text-xs font-bold text-gray-900 mb-3">🚩 Flags</h3>
              {client.flags.filter(f => !f.resolved).map(f => (
                <div key={f.id} className="flex items-start gap-2 bg-red-50 rounded-xl p-3 mb-2">
                  <Badge variant={f.type} />
                  <p className="text-[10px] text-red-700 flex-1">{f.message}</p>
                  <button onClick={() => { resolveFlag(client.id, f.id); addToast({ message: 'Resolved', type: 'success' }); }} className="text-[10px] text-red-400 hover:text-red-600 font-bold">Resolve</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5 anim-fade-up delay-200">
            {[{ id: 'trips', label: '✈️ Trips', count: client.trips.length }, { id: 'notes', label: '📝 Notes', count: client.notes.length }, { id: 'messages', label: '📧 Messages', count: client.messages.length }, { id: 'history', label: '📋 History', count: 0 }].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${activeTab === tab.id ? 'bg-white shadow-sm text-sw-blue' : 'text-gray-400 hover:text-gray-600'}`}>
                {tab.label} {tab.count > 0 && <span className="text-[9px] text-gray-300 ml-1">({tab.count})</span>}
              </button>
            ))}
          </div>

          {/* Trips */}
          {activeTab === 'trips' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up">
              {client.trips.length === 0 ? (
                <div className="text-center py-10 text-gray-300"><span className="text-4xl block mb-2">✈️</span><p className="text-sm">No trips this month</p></div>
              ) : (
                <div className="space-y-2">
                  {client.trips.map((trip, i) => (
                    <div key={trip.id} className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300 hover:shadow-md anim-slide-up ${trip.status === 'sold' ? 'bg-emerald-50/30 border-emerald-100' : 'bg-gray-50/50 border-gray-100 hover:border-sw-blue/20'}`} style={{ animationDelay: `${i * 60}ms` }}>
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${trip.status === 'sold' ? 'bg-emerald-500' : 'bg-sw-blue animate-pulse'}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-gray-800">{format(new Date(trip.startDate), 'MMM d')} — {format(new Date(trip.endDate), 'MMM d')}</span>
                          <Badge variant="info" label={tripLabels[trip.tripType]} />
                        </div>
                        {trip.sale && <p className="text-[10px] text-emerald-600 mt-0.5">Sold {format(new Date(trip.sale.dateSold), 'MMM d')} for <span className="font-black">${trip.sale.amount}</span></p>}
                      </div>
                      <Badge variant={trip.status} />
                      {trip.status === 'active' && (
                        <button onClick={() => { setSellModal(trip.id); setSellAmt(''); }} className="text-[10px] font-bold bg-sw-blue text-white px-3 py-1.5 rounded-lg hover:bg-sw-light transition-all hover:scale-105">Mark Sold</button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Notes */}
          {activeTab === 'notes' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up">
              <div className="space-y-3 mb-4">
                {client.notes.length === 0 ? <p className="text-sm text-gray-300 text-center py-6">No notes yet</p> : client.notes.map((n, i) => (
                  <div key={n.id} className="bg-gray-50 rounded-xl p-3 anim-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-sw-blue">{n.author}</span>
                      <span className="text-[10px] text-gray-300">{format(new Date(n.createdAt), 'MMM d, yyyy h:mm a')}</span>
                    </div>
                    <p className="text-xs text-gray-700">{n.content}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={newNote} onChange={e => setNewNote(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddNote()} placeholder="Add a note..."
                  className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-sw-blue/20" />
                <button onClick={handleAddNote} disabled={!newNote.trim()} className="bg-sw-blue text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-sw-light disabled:opacity-30 transition-all">Add</button>
              </div>
            </div>
          )}

          {/* Messages */}
          {activeTab === 'messages' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up">
              {client.messages.length === 0 ? <p className="text-sm text-gray-300 text-center py-6">No messages sent</p> : (
                <div className="space-y-2">
                  {client.messages.map((m, i) => (
                    <div key={m.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 hover:bg-gray-100 transition-colors anim-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                      <span className="text-lg">📧</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800">{m.subject}</p>
                        <p className="text-[10px] text-gray-400 truncate">{m.preview}</p>
                      </div>
                      <span className="text-[10px] text-gray-300 flex-shrink-0">{format(new Date(m.sentAt), 'MMM d')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* History */}
          {activeTab === 'history' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 anim-fade-up">
              <div className="space-y-3">
                <div className="text-center py-4"><p className="text-xs text-gray-400">Client since {format(new Date(client.createdAt), 'MMMM yyyy')}</p></div>
                {[
                  { date: 'Jul 2026', event: 'Current month active', icon: '🟢' },
                  { date: 'Jun 2026', event: 'Estimate sent, payment received', icon: '✅' },
                  { date: 'May 2026', event: 'All 5 trips cleared', icon: '✈️' },
                  { date: 'Apr 2026', event: 'Renewed premium subscription', icon: '💎' },
                ].map((h, i) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 anim-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                    <span>{h.icon}</span>
                    <div className="flex-1"><p className="text-xs font-medium text-gray-700">{h.event}</p></div>
                    <span className="text-[10px] text-gray-300">{h.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sell Modal */}
      <Modal isOpen={!!sellModal} onClose={() => setSellModal(null)} title="✈️ Mark Trip as Sold" size="sm">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1.5">Sale Amount ($)</label>
            <input type="number" value={sellAmt} onChange={e => setSellAmt(e.target.value)} placeholder="0.00" autoFocus
              className="w-full text-2xl font-black text-center border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-sw-blue/20" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setSellModal(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50">Cancel</button>
            <button onClick={handleSell} disabled={!sellAmt || parseFloat(sellAmt) <= 0} className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 disabled:opacity-30 transition-all hover:scale-[1.02]">Confirm Sale ✓</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
