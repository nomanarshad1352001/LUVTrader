import { useApp } from '../../store/AppContext';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const { setPage } = useApp();
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const stats = [
    { num: '10+', label: 'Years Operating', icon: '📅' },
    { num: '50+', label: 'Active Clients', icon: '👩‍✈️' },
    { num: '500+', label: 'Trips Cleared Monthly', icon: '✈️' },
    { num: '99%', label: 'Client Satisfaction', icon: '⭐' },
  ];

  const features = [
    { title: 'Real-Time Board Tracking', desc: 'See every trip on your board — active, sold, and pending — updated live.', icon: '📊', color: 'from-blue-500 to-indigo-600' },
    { title: 'Automated Estimates', desc: 'Monthly estimates generated and sent with one click. No more manual emails.', icon: '💰', color: 'from-emerald-500 to-teal-600' },
    { title: 'Secure Client Portal', desc: 'Your own login to check balances, trip status, and payment instructions 24/7.', icon: '🔒', color: 'from-purple-500 to-pink-600' },
    { title: 'TAP Management', desc: 'Seamless TAP status handling with automatic retainer offers and reactivation.', icon: '🎯', color: 'from-amber-500 to-orange-600' },
    { title: 'Smart Notifications', desc: 'Every email personalized with your data. Preview before send. Zero spam.', icon: '🔔', color: 'from-rose-500 to-red-600' },
    { title: 'Financial Dashboard', desc: 'Full picture of estimates, payments, sales, and balances across all clients.', icon: '📈', color: 'from-cyan-500 to-blue-600' },
  ];

  const testimonials = [
    { name: 'Jessica M.', base: 'DAL', text: "LUVTrader cleared my board in record time. I don't stress about trips anymore.", stars: 5 },
    { name: 'Chris H.', base: 'ATL', text: "Been with them for 5 years. The new portal makes everything so much easier to track.", stars: 5 },
    { name: 'Daniella S.', base: 'LAS', text: "The automated emails save me so much time. Always know where my balance stands.", stars: 5 },
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 50 ? 'bg-sw-blue/95 backdrop-blur-xl shadow-2xl py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${scrollY > 50 ? 'bg-sw-yellow' : 'bg-white/15 backdrop-blur-md border border-white/20'}`}>
              <span className="text-xl">✈️</span>
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight">LUVTrader</span>
              <p className="text-[8px] text-sw-yellow font-bold tracking-[0.2em] uppercase leading-none">Board Clearing Service</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
            <a href="#features" className="hover:text-sw-yellow transition-colors">Features</a>
            <a href="#how" className="hover:text-sw-yellow transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-sw-yellow transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setPage('login')} className="text-sm font-semibold text-white/90 hover:text-white transition-colors hidden sm:block">
              Sign In
            </button>
            <button onClick={() => setPage('login')} className="bg-sw-yellow hover:bg-sw-gold text-sw-blue px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-sw-yellow/25">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-sw-dark via-sw-blue to-sw-light overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[600px] h-[600px] -top-40 -right-40 bg-sw-yellow/5 rounded-full anim-float-slow" />
          <div className="absolute w-[400px] h-[400px] -bottom-20 -left-20 bg-white/5 rounded-full anim-float" />
          <div className="absolute w-[200px] h-[200px] top-1/3 right-1/4 bg-sw-yellow/3 rounded-full anim-float-delay" />
          {/* Flying planes */}
          <div className="absolute top-[20%] anim-plane opacity-20 text-4xl">✈️</div>
          <div className="absolute top-[60%] anim-plane opacity-10 text-2xl" style={{ animationDelay: '-4s', animationDuration: '16s' }}>✈️</div>
          <div className="absolute top-[40%] anim-plane opacity-15 text-3xl" style={{ animationDelay: '-8s', animationDuration: '20s' }}>✈️</div>
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Left content */}
          <div className={`flex-1 text-center lg:text-left transition-all duration-1000 ${visible ? 'anim-slide-right' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-sw-green animate-pulse" />
              <span className="text-xs font-semibold text-white/80">Trusted by Southwest FAs for 10+ Years</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
              A Clear Board<br />
              <span className="text-gradient">Is a Happy Board</span>
            </h1>
            <p className="text-lg text-white/70 max-w-lg mb-8 leading-relaxed">
              The #1 board-clearing service for Southwest Airlines flight attendants.
              We sell your trips so you can enjoy your time off.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => setPage('login')}
                className="group relative bg-sw-yellow hover:bg-sw-gold text-sw-blue px-8 py-4 rounded-2xl text-base font-bold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-sw-yellow/30 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Client Portal Login
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <div className="absolute inset-0 anim-shimmer" />
              </button>
              <a href="#features" className="flex items-center justify-center gap-2 text-white/80 hover:text-white px-6 py-4 rounded-2xl border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all text-sm font-semibold">
                <span>See How It Works</span>
                <span className="anim-bounce-soft">↓</span>
              </a>
            </div>
          </div>

          {/* Right — Animated Dashboard Preview */}
          <div className={`flex-1 max-w-lg w-full transition-all duration-1000 delay-300 ${visible ? 'anim-slide-left' : 'opacity-0'}`}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-sw-yellow/20 to-sw-light/20 rounded-3xl blur-2xl" />
              <div className="relative glass rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-xs text-white/40 ml-2 font-medium">clients.luvtrader.com</span>
                </div>
                {/* Mini dashboard cards */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[{ l: 'Active Clients', v: '12', c: 'from-emerald-400 to-emerald-600' }, { l: 'Trips Sold', v: '47', c: 'from-sw-yellow to-amber-500' }, { l: 'Revenue', v: '$3,850', c: 'from-purple-400 to-purple-600' }, { l: 'Clear Rate', v: '94%', c: 'from-sky-400 to-blue-600' }].map((card, i) => (
                    <div key={i} className="bg-white/8 rounded-xl p-3 anim-fade-scale" style={{ animationDelay: `${800 + i * 200}ms` }}>
                      <p className="text-[10px] text-white/50 mb-1">{card.l}</p>
                      <p className={`text-xl font-black bg-gradient-to-r ${card.c} bg-clip-text text-transparent`}>{card.v}</p>
                    </div>
                  ))}
                </div>
                {/* Mini trip rows */}
                {['Jul 2–4 · 3-Day', 'Jul 8–9 · 2-Day', 'Jul 14–16 · 3-Day'].map((trip, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 rounded-lg p-2.5 mb-2 anim-slide-up" style={{ animationDelay: `${1600 + i * 150}ms` }}>
                    <div className={`w-2 h-2 rounded-full ${i < 2 ? 'bg-emerald-400' : 'bg-sw-yellow animate-pulse'}`} />
                    <span className="text-xs text-white/70 flex-1">{trip}</span>
                    <span className={`text-xs font-bold ${i < 2 ? 'text-emerald-400' : 'text-white/40'}`}>{i < 2 ? `$${65 + i * 20}` : 'Pending'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 anim-bounce-soft">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-white/40 animate-pulse" />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative -mt-12 z-10 max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center anim-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="text-2xl mb-1 block">{s.icon}</span>
              <p className="text-2xl sm:text-3xl font-black text-sw-blue">{s.num}</p>
              <p className="text-xs text-gray-500 font-medium mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-sw-blue/5 text-sw-blue text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">Platform Features</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">Everything You Need,<br />Nothing You Don't</h2>
            <p className="text-gray-500 max-w-md mx-auto">Built specifically for Southwest flight attendants who want their boards cleared efficiently.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-sw-yellow/50 hover:shadow-xl hover:shadow-sw-yellow/5 transition-all duration-500 hover:-translate-y-2 cursor-default">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {f.icon}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-sw-yellow/10 text-sw-blue text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">How LUVTrader Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Share your schedule and base assignment. We handle the rest.', icon: '📝' },
              { step: '02', title: 'We Post', desc: 'Your trips are posted across our network with strategic timing.', icon: '📡' },
              { step: '03', title: 'Trips Sell', desc: 'Watch your board clear in real-time from your client portal.', icon: '✅' },
              { step: '04', title: 'Get Paid', desc: 'Transparent billing with credits and refunds handled automatically.', icon: '💵' },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                {i < 3 && <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-sw-yellow/40 to-transparent" />}
                <div className="w-16 h-16 bg-sw-blue rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-sw-blue/20">
                  {item.icon}
                </div>
                <span className="text-[10px] font-black text-sw-yellow tracking-widest">STEP {item.step}</span>
                <h3 className="text-base font-bold text-gray-900 mt-1 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">Client Love</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Hear From Our Flight Attendants</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="flex mb-2">{'⭐'.repeat(t.stars)}</div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sw-blue/10 flex items-center justify-center text-lg">👩‍✈️</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">Base: {t.base}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-sw-blue to-sw-light rounded-[2rem] blur-xl opacity-10" />
          <div className="relative bg-gradient-to-br from-sw-blue via-sw-blue to-sw-dark rounded-3xl p-10 sm:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div className="relative">
              <span className="text-5xl mb-4 block">✈️</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Ready to Clear Your Board?</h2>
              <p className="text-white/60 max-w-md mx-auto mb-8">Join 50+ Southwest flight attendants who trust LUVTrader with their monthly boards.</p>
              <button onClick={() => setPage('login')} className="bg-sw-yellow hover:bg-sw-gold text-sw-blue px-10 py-4 rounded-2xl text-base font-bold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-sw-yellow/30">
                Access Your Portal →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">✈️</span>
            <span className="font-bold text-sw-blue">LUVTrader</span>
            <span className="text-xs text-gray-400">© 2026</span>
          </div>
          <p className="text-xs text-gray-400 font-medium">A Clear Board Is a Happy Board</p>
          <button onClick={() => setPage('login')} className="text-sm font-semibold text-sw-blue hover:text-sw-light transition-colors">
            Client Login →
          </button>
        </div>
      </footer>
    </div>
  );
}
