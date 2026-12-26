'use client';

import Link from 'next/link';
import { Mail, Video, Shield, UserCheck } from 'lucide-react';

const teamMembers = [
  { name: 'Sarah Chen', role: 'Lead Architect', email: 'sarah.chen@taskflow.dev', status: 'Online', avatar: 'SC' },
  { name: 'Marcus Vance', role: 'Product Manager', email: 'marcus.vance@taskflow.dev', status: 'In Meeting', avatar: 'MV' },
  { name: 'Elena Rostova', role: 'AI Engineer', email: 'elena.rostova@taskflow.dev', status: 'Online', avatar: 'ER' },
  { name: 'Jason Smyth', role: 'Full Stack Developer', email: 'jason@taskflow.dev', status: 'Online', avatar: 'JS' },
  { name: 'Dev Patel', role: 'Backend Specialist', email: 'dev.patel@taskflow.dev', status: 'Offline', avatar: 'DP' },
  { name: 'Maya Lin', role: 'UI/UX Designer', email: 'maya.lin@taskflow.dev', status: 'Online', avatar: 'ML' },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Team Members</h1>
          <p className="text-xs text-gray-400 mt-0.5">Manage workspace collaborators and launch direct video calls.</p>
        </div>

        <Link
          href="/meet"
          className="flex items-center space-x-2 py-2 px-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all"
        >
          <Video className="w-3.5 h-3.5" />
          <span>Start Instant Meeting</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {teamMembers.map((member, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-5 border border-[#1a2333] flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm">
                {member.avatar}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{member.name}</h3>
                <p className="text-xs text-gray-400">{member.role}</p>
                <span className="inline-flex items-center space-x-1 text-[10px] text-emerald-400 mt-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span>{member.status}</span>
                </span>
              </div>
            </div>

            <Link
              href="/meet"
              className="p-2 bg-[#0e1422] border border-[#1a2333] hover:border-indigo-500/50 hover:bg-indigo-600/20 text-indigo-400 rounded-xl transition-all"
              title="Call Member"
            >
              <Video className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
