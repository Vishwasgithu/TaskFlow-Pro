'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Sprint Calendar</h1>
          <p className="text-xs text-gray-400 mt-1">Milestones, deadlines, and key releases.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 bg-[#0e1422] border border-[#1a2333] text-gray-400 hover:text-white rounded-xl">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-white px-2">August 2026</span>
          <button className="p-2 bg-[#0e1422] border border-[#1a2333] text-gray-400 hover:text-white rounded-xl">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-[#1a2333]">
        <div className="grid grid-cols-7 border-b border-[#1a2333] text-center text-[10px] font-mono font-bold text-gray-400 py-3 bg-[#080a0f]">
          <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
        </div>
        <div className="grid grid-cols-7 auto-rows-[90px] divide-x divide-y divide-[#1a2333]">
          {days.map((day) => (
            <div key={day} className="p-2 bg-[#0e1422]/30 hover:bg-[#111726] transition-colors">
              <span className="text-xs font-mono text-gray-400">{day}</span>
              {day === 8 && (
                <div className="bg-indigo-600/30 text-indigo-300 text-[10px] p-1 rounded mt-1 border border-indigo-500/30">
                  Swasthik AI Beta Release
                </div>
              )}
              {day === 15 && (
                <div className="bg-emerald-600/30 text-emerald-300 text-[10px] p-1 rounded mt-1 border border-emerald-500/30">
                  Stripe Sync Deadline
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
