import { useApp } from '../../store/AppContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto flex items-center gap-3 bg-white rounded-xl shadow-xl border border-gray-100 px-4 py-3 min-w-[280px] anim-slide-up">
          <span>{icons[t.type]}</span>
          <span className="text-sm font-medium text-gray-800 flex-1">{t.message}</span>
          <button onClick={() => removeToast(t.id)} className="text-gray-300 hover:text-gray-500 text-xs font-bold">✕</button>
        </div>
      ))}
    </div>
  );
}
