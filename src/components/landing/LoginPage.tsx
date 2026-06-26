import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { UserRole } from '../../types';

export default function LoginPage() {
  const { setPage, setCurrentRole } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  useState(() => { setTimeout(() => setMounted(true), 50); });

  const roles: { role: UserRole; label: string; desc: string; icon: string; email: string }[] = [
    { role: 'admin', label: 'Admin / Owner', desc: 'Full dashboard access', icon: '👑', email: 'admin@luvtrader.com' },
    { role: 'operations', label: 'Operations', desc: 'Daily ops board', icon: '⚙️', email: 'ops@luvtrader.com' },
    { role: 'client', label: 'Client Portal', desc: 'View your board', icon: '👩‍✈️', email: 'jessica.t@email.com' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setCurrentRole(selectedRole);
      setPage('crm');
    }, 1200);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-sw-dark via-sw-blue to-sw-light overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[500px] h-[500px] -top-32 -right-32 bg-sw-yellow/8 rounded-full anim-float-slow" />
        <div className="absolute w-[400px] h-[400px] -bottom-32 -left-32 bg-white/5 rounded-full anim-float" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-[15%] left-[10%] text-4xl opacity-10 anim-float">✈️</div>
        <div className="absolute bottom-[20%] right-[15%] text-3xl opacity-10 anim-float-delay">✈️</div>
      </div>

      {/* Back button */}
      <button onClick={() => setPage('landing')} className="absolute top-6 left-6 z-20 flex items-center gap-2 text-white/60 hover:text-white transition-all text-sm font-medium group">
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Home
      </button>

      {/* Login Card */}
      <div className={`relative z-10 w-full max-w-md mx-4 transition-all duration-700 ${mounted ? 'anim-fade-scale' : 'opacity-0'}`}>
        <div className="absolute -inset-1 bg-gradient-to-r from-sw-yellow/30 to-sw-light/30 rounded-[2rem] blur-xl opacity-50" />
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-sw-blue to-sw-dark p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="relative">
              <div className="w-16 h-16 bg-sw-yellow rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sw-yellow/30 anim-bounce-soft">
                <span className="text-3xl">✈️</span>
              </div>
              <h1 className="text-2xl font-black text-white">Welcome Back</h1>
              <p className="text-white/50 text-sm mt-1">Sign in to your LUVTrader account</p>
            </div>
          </div>

          {/* Role Selector */}
          <div className="px-8 pt-6">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 block">Select Your Role</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(r => (
                <button
                  key={r.role}
                  onClick={() => { setSelectedRole(r.role); setEmail(r.email); setPassword('demo1234'); }}
                  className={`p-3 rounded-xl border-2 text-center transition-all duration-300 ${
                    selectedRole === r.role
                      ? 'border-sw-blue bg-sw-blue/5 shadow-md shadow-sw-blue/10 scale-[1.02]'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-xl block mb-1">{r.icon}</span>
                  <span className={`text-[11px] font-bold block ${selectedRole === r.role ? 'text-sw-blue' : 'text-gray-600'}`}>{r.label}</span>
                  <span className="text-[9px] text-gray-400 block">{r.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="p-8 pt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-sm">📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sw-blue/20 focus:border-sw-blue transition-all bg-gray-50/50 hover:bg-white"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Password</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-sm">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sw-blue/20 focus:border-sw-blue transition-all bg-gray-50/50 hover:bg-white"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative bg-gradient-to-r from-sw-blue to-sw-light text-white py-3.5 rounded-xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-sw-blue/25 hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 overflow-hidden group"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In as {roles.find(r => r.role === selectedRole)?.label}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              )}
              <div className="absolute inset-0 anim-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              Demo Mode — Click any role & sign in to explore
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
