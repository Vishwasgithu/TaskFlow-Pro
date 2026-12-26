'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, CheckCircle2, Users, Calendar, Video, Plus, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const pathname = usePathname();

  const nav = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/projects', label: 'Projects', icon: FolderKanban, badge: '6' },
    { href: '/tasks', label: 'Tasks', icon: CheckCircle2, badge: '50' },
    { href: '/calendar', label: 'Calendar', icon: Calendar },
    { href: '/team', label: 'Team', icon: Users, badge: '10' },
    { href: '/meet', label: 'Video Meet', icon: Video, badge: 'LIVE', badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  ];

  return (
    <aside className="w-64 bg-[#090d16] border-r border-[#1a2333] flex flex-col justify-between h-screen fixed left-0 top-0 z-50">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-[#1a2333]">
          <div className="flex items-center space-x-3 p-2 rounded-xl bg-[#111726]">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-indigo-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">TaskFlow Pro</p>
              <p className="text-[10px] text-gray-400">Enterprise HQ</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-3 py-4 space-y-1 flex-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all',
                  isActive
                    ? 'bg-[#141c2e] text-indigo-400 font-semibold border border-indigo-500/20 shadow-sm'
                    : 'text-gray-400 hover:text-gray-100 hover:bg-[#0f1523]'
                )}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={cn('w-4 h-4', isActive ? 'text-indigo-400' : 'text-gray-500')} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={cn('text-[10px] font-mono px-1.5 py-0.5 rounded border', item.badgeColor || 'bg-[#151c2c] text-gray-400 border-[#1a2333]')}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Quick Action Button */}
        <div className="px-3 py-2">
          <Link
            href="/tasks"
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </Link>
        </div>

        {/* User Footer */}
        <div className="p-3 border-t border-[#1a2333] bg-[#070a11]">
          <div className="flex items-center space-x-2.5 p-2 rounded-xl bg-[#0e1422] border border-[#1a2333]">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
              JS
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Jason Smyth</p>
              <p className="text-[10px] text-gray-400">jason@taskflow.dev</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
