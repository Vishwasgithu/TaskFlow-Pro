'use client';

import { FolderKanban, CheckCircle2, AlertCircle, Users, Clock } from 'lucide-react';

export default function DashboardPage() {
  const statusData = [
    { label: 'in_review', count: 3, max: 8 },
    { label: 'todo', count: 6, max: 8 },
    { label: 'done', count: 6, max: 8 },
    { label: 'in_progress', count: 4, max: 8 },
  ];

  const priorityData = [
    { label: 'Medium', count: 5, color: 'bg-blue-500' },
    { label: 'High', count: 4, color: 'bg-orange-500' },
    { label: 'Low', count: 2, color: 'bg-slate-400' },
    { label: 'Urgent', count: 2, color: 'bg-rose-500' },
  ];

  const recentActivity = [
    { name: 'Priya Nair', action: 'completed task "Define new design tokens"', time: 'Jul 10, 11:54 PM' },
    { name: 'Diego Ruiz', action: 'completed task "Crash reporting integration"', time: 'Jul 10, 11:54 PM' },
    { name: 'Priya Nair', action: 'completed task "Simplify signup form"', time: 'Jul 10, 11:54 PM' },
    { name: 'Marcus Lee', action: 'completed task "Add product tour"', time: 'Jul 10, 11:54 PM' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-xs text-gray-400 mt-0.5">Overview of your team's work and progress.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-[#1a2333] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Active Projects</p>
            <p className="text-2xl font-bold text-white mt-2">
              2 <span className="text-sm font-normal text-gray-500">/ 4</span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#1e293b] flex items-center justify-center text-indigo-400">
            <FolderKanban className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#1a2333] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Tasks Completed</p>
            <p className="text-2xl font-bold text-white mt-2">
              4 <span className="text-sm font-normal text-gray-500">/ 13</span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#1e293b] flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#1a2333] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Overdue Tasks</p>
            <p className="text-2xl font-bold text-white mt-2">2</p>
            <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
              Needs attention
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#1e293b] flex items-center justify-center text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#1a2333] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Team Members</p>
            <p className="text-2xl font-bold text-white mt-2">5</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#1e293b] flex items-center justify-center text-purple-400">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-5 border border-[#1a2333]">
          <h3 className="text-sm font-bold text-white">Tasks by Status</h3>
          <p className="text-xs text-gray-400 mt-0.5">Current state of all tasks</p>

          <div className="space-y-4 mt-6">
            {statusData.map((item) => (
              <div key={item.label} className="flex items-center space-x-3 text-xs">
                <span className="w-20 text-right font-mono text-gray-400 text-[11px]">{item.label}</span>
                <div className="flex-1 bg-[#080a0f] h-7 rounded-lg overflow-hidden border border-[#1a2333] relative">
                  <div
                    className="bg-indigo-600 h-full rounded-lg transition-all duration-500"
                    style={{ width: `${(item.count / item.max) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#1a2333]">
          <h3 className="text-sm font-bold text-white">Tasks by Priority</h3>
          <p className="text-xs text-gray-400 mt-0.5">Task count per priority level</p>

          <div className="space-y-4 mt-6">
            {priorityData.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                  <span className="text-gray-200 font-medium">{item.label}</span>
                </div>
                <span className="w-6 h-6 rounded-full bg-[#080a0f] border border-[#1a2333] flex items-center justify-center text-[10px] font-mono text-gray-400">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#1a2333]">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white">Recent Activity</h3>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Latest updates across all projects</p>

          <div className="space-y-4 mt-6">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-start space-x-3 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></span>
                <div>
                  <p className="text-gray-200 font-medium">
                    <span className="font-bold text-white">{act.name}</span> {act.action}
                  </p>
                  <p className="text-[10px] text-gray-500 mt-0.5 font-mono">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
