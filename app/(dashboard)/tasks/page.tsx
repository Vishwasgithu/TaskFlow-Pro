'use client';

import { useState } from 'react';
import { Plus, CheckCircle, Clock, AlertTriangle, Filter } from 'lucide-react';

const mockTasks = [
  { id: '101', title: 'Refactor Whisper speech-to-text pipeline', priority: 'High', status: 'In Progress', project: 'Swasthik AI', assignee: 'Jason Smyth' },
  { id: '102', title: 'Implement triage risk score classifier', priority: 'Urgent', status: 'Todo', project: 'Swasthik AI', assignee: 'Sarah Chen' },
  { id: '103', title: 'Setup WebRTC audio/video socket server', priority: 'Urgent', status: 'In Review', project: 'TaskFlow HQ', assignee: 'Marcus Vance' },
  { id: '104', title: 'Integrate local dialect TTS model', priority: 'Medium', status: 'Done', project: 'Asha-Sahaayak', assignee: 'Elena Rostova' },
  { id: '105', title: 'Build offline sync queue for field workers', priority: 'High', status: 'Todo', project: 'Asha-Sahaayak', assignee: 'Dev Patel' },
  { id: '106', title: 'Create usage tier meter for API webhooks', priority: 'Low', status: 'In Progress', project: 'Stripe Billing', assignee: 'Maya Lin' },
];

export default function TasksPage() {
  const [tasks] = useState(mockTasks);
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredTasks = selectedStatus === 'All'
    ? tasks
    : tasks.filter(t => t.status.toLowerCase() === selectedStatus.toLowerCase());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Tasks & Issues</h1>
          <p className="text-xs text-gray-400 mt-0.5">Track, filter, and assign development tasks.</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-[#0e1422] border border-[#1a2333] rounded-xl p-1 text-xs">
            {['All', 'Todo', 'In Progress', 'In Review', 'Done'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  selectedStatus === st ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button className="flex items-center space-x-2 py-2 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all">
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Task List Table */}
      <div className="glass-card rounded-2xl border border-[#1a2333] overflow-hidden">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#080a0f] border-b border-[#1a2333] text-gray-400 font-mono uppercase text-[10px]">
            <tr>
              <th className="p-4">Issue ID</th>
              <th className="p-4">Task Title</th>
              <th className="p-4">Project</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Status</th>
              <th className="p-4">Assignee</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1a2333]">
            {filteredTasks.map((t) => (
              <tr key={t.id} className="hover:bg-[#111726]/50 transition-colors">
                <td className="p-4 font-mono text-indigo-400 font-semibold">#{t.id}</td>
                <td className="p-4 font-medium text-white">{t.title}</td>
                <td className="p-4 text-gray-400">{t.project}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    t.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    t.priority === 'High' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    'bg-slate-500/20 text-slate-300 border border-slate-500/30'
                  }`}>
                    {t.priority}
                  </span>
                </td>
                <td className="p-4">
                  <span className="flex items-center space-x-1.5 text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                    <span>{t.status}</span>
                  </span>
                </td>
                <td className="p-4 font-medium text-gray-200">{t.assignee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
