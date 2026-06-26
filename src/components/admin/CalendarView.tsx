import { useApp } from '../../store/AppContext';
import { useState } from 'react';

export default function CalendarView() {
  const { clients } = useApp();
  const [_currentMonth] = useState(6); // July (0-indexed)
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const firstDayOfWeek = 3; // July 2026 starts on Wednesday

  const allTrips = clients.flatMap(c => c.trips.map(t => ({ ...t, clientName: c.cwaName, avatar: c.avatar })));

  const getTripsForDay = (day: number) => {
    const date = `2026-07-${String(day).padStart(2, '0')}`;
    return allTrips.filter(t => t.startDate <= date && t.endDate >= date);
  };

  const emptySlots = Array.from({ length: firstDayOfWeek }, (_, i) => i);

  return (
    <div>
      <div className="mb-6 anim-fade-up">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📅 Calendar</h1>
        <p className="text-sm text-gray-400 mt-1">July 2026 — Trip board overview</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden anim-fade-up delay-100">
        {/* Header */}
        <div className="bg-sw-blue text-white p-5 flex items-center justify-between">
          <button className="text-white/60 hover:text-white transition-colors font-bold text-sm">← Jun</button>
          <h2 className="text-lg font-black">July 2026</h2>
          <button className="text-white/60 hover:text-white transition-colors font-bold text-sm">Aug →</button>
        </div>

        {/* Day Names */}
        <div className="grid grid-cols-7 border-b border-gray-100">
          {dayNames.map(d => (
            <div key={d} className="py-2.5 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">{d}</div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7">
          {emptySlots.map(i => <div key={`e-${i}`} className="p-2 min-h-[90px] bg-gray-50/50" />)}
          {days.map((day, i) => {
            const trips = getTripsForDay(day);
            const soldCount = trips.filter(t => t.status === 'sold').length;
            const activeCount = trips.filter(t => t.status === 'active').length;
            const isToday = day === 15; // Simulated "today"

            return (
              <div key={day} className={`p-2 min-h-[90px] border-t border-r border-gray-50 transition-all hover:bg-sw-blue/[0.02] anim-fade-in ${isToday ? 'bg-sw-yellow/5' : ''}`}
                style={{ animationDelay: `${100 + i * 15}ms` }}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${isToday ? 'w-6 h-6 rounded-full bg-sw-blue text-white flex items-center justify-center' : 'text-gray-600'}`}>{day}</span>
                  {trips.length > 0 && (
                    <div className="flex gap-0.5">
                      {soldCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                      {activeCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-sw-blue animate-pulse" />}
                    </div>
                  )}
                </div>
                <div className="space-y-0.5">
                  {trips.slice(0, 3).map(t => (
                    <div key={t.id} className={`text-[8px] font-semibold px-1 py-0.5 rounded truncate ${t.status === 'sold' ? 'bg-emerald-50 text-emerald-600' : 'bg-sw-blue/5 text-sw-blue'}`}>
                      {t.avatar} {t.clientName?.split(' ')[0]}
                    </div>
                  ))}
                  {trips.length > 3 && <span className="text-[8px] text-gray-300 font-bold">+{trips.length - 3} more</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-4 justify-center anim-fade-up delay-300">
        <span className="flex items-center gap-1.5 text-xs text-gray-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Sold</span>
        <span className="flex items-center gap-1.5 text-xs text-gray-400"><span className="w-2.5 h-2.5 rounded-full bg-sw-blue animate-pulse" /> Active</span>
        <span className="flex items-center gap-1.5 text-xs text-gray-400"><span className="w-5 h-5 rounded-full bg-sw-blue text-white text-[8px] flex items-center justify-center font-bold">15</span> Today</span>
      </div>
    </div>
  );
}
