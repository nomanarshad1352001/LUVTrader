import { useApp } from '../../store/AppContext';
import { useState } from 'react';
import Modal from '../ui/Modal';
import { format } from 'date-fns';

export default function EmailQueue() {
  const { pendingEmails, approvePendingEmail, dismissPendingEmail } = useApp();
  const [preview, setPreview] = useState<string | null>(null);
  const email = preview ? pendingEmails.find(e => e.id === preview) : null;

  const typeLabels: Record<string, { label: string; icon: string; color: string }> = {
    estimate: { label: 'Estimate', icon: '💰', color: 'bg-sw-blue/10 text-sw-blue' },
    end_of_month: { label: 'End of Month', icon: '📊', color: 'bg-emerald-100 text-emerald-700' },
    tap_offer: { label: 'TAP Offer', icon: '🎯', color: 'bg-amber-100 text-amber-700' },
    rt_reminder: { label: 'RT Reminder', icon: '🔔', color: 'bg-purple-100 text-purple-700' },
    refund: { label: 'Refund', icon: '💸', color: 'bg-sky-100 text-sky-700' },
  };

  return (
    <div>
      <div className="mb-6 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📧 Email Queue</h1>
        <p className="text-sm text-gray-400 mt-1">Review automated emails before sending. {pendingEmails.length} pending.</p>
      </div>

      {pendingEmails.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100 anim-fade-scale">
          <span className="text-5xl block mb-4">📭</span>
          <p className="text-lg font-bold text-gray-300">No Pending Emails</p>
          <p className="text-sm text-gray-200 mt-1">All automated emails have been reviewed</p>
        </div>
      ) : (
        <div className="space-y-3">
          {pendingEmails.map((pe, i) => {
            const t = typeLabels[pe.type] || { label: pe.type, icon: '📧', color: 'bg-gray-100 text-gray-600' };
            return (
              <div key={pe.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 anim-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${t.color}`}>{t.icon} {t.label}</span>
                      <span className="text-[10px] text-gray-300">🕐 {format(new Date(pe.createdAt), 'MMM d, h:mm a')}</span>
                    </div>
                    <p className="text-sm font-bold text-gray-900 mb-0.5">To: {pe.clientName}</p>
                    <p className="text-xs text-gray-500">{pe.subject}</p>
                    <p className="text-[10px] text-gray-300 mt-1 truncate">{pe.body.substring(0, 100)}...</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => setPreview(pe.id)} className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-500 hover:bg-gray-50 transition-all">👁️ Preview</button>
                    <button onClick={() => approvePendingEmail(pe.id)} className="px-3 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition-all hover:scale-105">📤 Send</button>
                    <button onClick={() => dismissPendingEmail(pe.id)} className="px-3 py-2 rounded-xl border border-red-200 text-red-400 text-xs font-bold hover:bg-red-50 transition-all">✕</button>
                  </div>
                </div>
              </div>
            );
          })}
          {pendingEmails.length > 1 && (
            <div className="flex justify-end pt-2 anim-fade-up delay-400">
              <button onClick={() => pendingEmails.forEach(pe => approvePendingEmail(pe.id))}
                className="bg-sw-blue text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-sw-light transition-all hover:scale-105 hover:shadow-lg hover:shadow-sw-blue/20">
                ✅ Send All ({pendingEmails.length})
              </button>
            </div>
          )}
        </div>
      )}

      <Modal isOpen={!!email} onClose={() => setPreview(null)} title="📧 Email Preview" size="md">
        {email && (
          <div>
            <div className="bg-gray-50 rounded-xl p-4 mb-3 space-y-2">
              <div className="flex justify-between text-xs"><span className="text-gray-400">To</span><span className="font-bold text-gray-800">{email.clientName}</span></div>
              <div className="flex justify-between text-xs"><span className="text-gray-400">Subject</span><span className="font-semibold text-gray-700">{email.subject}</span></div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5">
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{email.body}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { dismissPendingEmail(email.id); setPreview(null); }} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50">Discard</button>
              <button onClick={() => { approvePendingEmail(email.id); setPreview(null); }} className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 transition-all">📤 Send</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
