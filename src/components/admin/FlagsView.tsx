import { useApp } from '../../store/AppContext';
import Badge from '../ui/Badge';

export default function FlagsView() {
  const { clients, resolveFlag, addToast } = useApp();
  const allFlags = clients.flatMap(c => c.flags.map(f => ({ ...f, clientName: c.cwaName, clientBase: c.base, clientId: c.id, avatar: c.avatar })));
  const unresolved = allFlags.filter(f => !f.resolved);
  const resolved = allFlags.filter(f => f.resolved);

  return (
    <div>
      <div className="mb-6 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">🚩 Flags & Alerts</h1>
        <p className="text-sm text-gray-400 mt-1">{unresolved.length} unresolved flag{unresolved.length !== 1 ? 's' : ''}</p>
      </div>

      {unresolved.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-emerald-100 anim-fade-scale">
          <span className="text-5xl block mb-4">🛡️</span>
          <p className="text-lg font-bold text-emerald-500">All Clear!</p>
          <p className="text-sm text-gray-300 mt-1">No unresolved flags</p>
        </div>
      ) : (
        <div className="space-y-3 mb-8">
          {unresolved.map((f, i) => (
            <div key={f.id} className="bg-white rounded-2xl shadow-sm border border-red-100 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 anim-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-xl flex-shrink-0">⚠️</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-lg">{f.avatar}</span>
                    <span className="text-sm font-bold text-gray-900">{f.clientName}</span>
                    <span className="text-[10px] text-gray-300">({f.clientBase})</span>
                    <Badge variant={f.type} />
                  </div>
                  <p className="text-xs text-gray-600">{f.message}</p>
                </div>
                <button onClick={() => { resolveFlag(f.clientId, f.id); addToast({ message: 'Flag resolved', type: 'success' }); }}
                  className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-bold hover:bg-emerald-100 transition-all hover:scale-105 flex-shrink-0">
                  ✅ Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {resolved.length > 0 && (
        <div className="anim-fade-up delay-300">
          <h2 className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mb-3">Resolved</h2>
          <div className="space-y-2">
            {resolved.map(f => (
              <div key={f.id} className="bg-gray-50 rounded-xl p-3.5 opacity-50 flex items-center gap-3">
                <span>✅</span>
                <span className="text-xs text-gray-400"><span className="font-semibold">{f.clientName}</span> — {f.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
