import { useState } from 'react';
import { useApp } from '../../store/AppContext';

export default function SettingsView() {
  const { addToast } = useApp();
  const [autoSend, setAutoSend] = useState(false);
  const [notifyFlags, setNotifyFlags] = useState(true);
  const [rtReminder, setRtReminder] = useState(true);

  const Toggle = ({ on, toggle }: { on: boolean; toggle: () => void }) => (
    <button onClick={toggle} className={`w-11 h-6 rounded-full transition-all duration-300 relative ${on ? 'bg-sw-blue' : 'bg-gray-200'}`}>
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );

  return (
    <div>
      <div className="mb-8 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">⚙️ Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Platform configuration & preferences</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Business Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-100">
          <h2 className="text-sm font-bold text-gray-900 mb-5 flex items-center gap-2">🏢 Business Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Business Name', value: 'LUVTrader', icon: '✈️' },
              { label: 'Email', value: 'admin@luvtrader.com', icon: '📧' },
              { label: 'Domain', value: 'luvtrader.com', icon: '🌐' },
              { label: 'Portal URL', value: 'clients.luvtrader.com', icon: '🔗' },
            ].map((f, i) => (
              <div key={i} className="anim-slide-up" style={{ animationDelay: `${200 + i * 60}ms` }}>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">{f.icon} {f.label}</label>
                <input type="text" defaultValue={f.value} className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-sw-blue/20 bg-gray-50/50 hover:bg-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Email Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-200">
          <h2 className="text-sm font-bold text-gray-900 mb-5 flex items-center gap-2">📧 Email Automation</h2>
          <div className="space-y-4">
            {[
              { label: 'Auto-send Estimates', desc: 'Send estimate emails immediately without preview', state: autoSend, set: () => setAutoSend(!autoSend) },
              { label: 'Flag Notifications', desc: 'Get notified when new flags are created', state: notifyFlags, set: () => setNotifyFlags(!notifyFlags) },
              { label: 'RT Month Reminders', desc: 'Auto-queue RT bidding reminders on the 8th', state: rtReminder, set: () => setRtReminder(!rtReminder) },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2 anim-slide-up" style={{ animationDelay: `${400 + i * 80}ms` }}>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{s.label}</p>
                  <p className="text-[10px] text-gray-400">{s.desc}</p>
                </div>
                <Toggle on={s.state} toggle={s.set} />
              </div>
            ))}
          </div>
        </div>

        {/* Payment Links */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-300">
          <h2 className="text-sm font-bold text-gray-900 mb-5 flex items-center gap-2">💳 Payment Links</h2>
          <div className="space-y-3">
            {[
              { label: 'Venmo', value: '@luvtrader', color: 'bg-[#008CFF]' },
              { label: 'PayPal', value: 'luvtrader@email.com', color: 'bg-[#0070BA]' },
              { label: 'Zelle', value: 'luvtrader@email.com', color: 'bg-[#6D1ED4]' },
            ].map((p, i) => (
              <div key={i} className="flex items-center gap-3 anim-slide-up" style={{ animationDelay: `${600 + i * 60}ms` }}>
                <div className={`w-9 h-9 ${p.color} rounded-lg flex items-center justify-center text-white text-[10px] font-black`}>{p.label[0]}</div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{p.label}</label>
                  <input type="text" defaultValue={p.value} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sw-blue/20 mt-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Design */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 anim-fade-up delay-400">
          <h2 className="text-sm font-bold text-gray-900 mb-5 flex items-center gap-2">🎨 Branding</h2>
          <div className="flex items-center gap-6 flex-wrap">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Primary Color</label>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-sw-blue shadow-lg shadow-sw-blue/30" />
                <span className="text-xs font-mono text-gray-500">#003594</span>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Accent Color</label>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-sw-yellow shadow-lg shadow-sw-yellow/30" />
                <span className="text-xs font-mono text-gray-500">#FFBF27</span>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Font</label>
              <span className="text-sm font-bold text-gray-700">Montserrat</span>
            </div>
          </div>
        </div>

        <button onClick={() => addToast({ message: 'Settings saved!', type: 'success' })}
          className="w-full bg-sw-blue text-white py-3 rounded-xl font-bold text-sm hover:bg-sw-light transition-all hover:scale-[1.01] hover:shadow-lg hover:shadow-sw-blue/20 anim-fade-up delay-500">
          Save Settings ✓
        </button>
      </div>
    </div>
  );
}
