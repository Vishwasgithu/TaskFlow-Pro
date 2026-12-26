'use client';

import { Search, Bell, Command, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-14 bg-[#080a0f]/80 backdrop-blur-xl border-b border-[#1a2333] flex items-center justify-between px-8 sticky top-0 z-30 ml-64">
      <div className="relative w-80">
        <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search issues, projects, or docs..."
          className="w-full bg-[#0e1422] border border-[#1a2333] rounded-xl pl-9 pr-12 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50"
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center space-x-0.5 text-gray-500 text-[10px] font-mono bg-[#161e30] px-1.5 py-0.5 rounded">
          <Command className="w-2.5 h-2.5" />
          <span>K</span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1.5 bg-[#111726] border border-[#1a2333] px-2.5 py-1 rounded-full text-[11px] font-medium text-indigo-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>AI Engine Active</span>
        </div>
        <button aria-label="Notifications" className="p-1.5 text-gray-400 hover:text-white rounded-lg relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 bg-indigo-500 rounded-full absolute top-1.5 right-1.5"></span>
        </button>
      </div>
    </header>
  );
}
