'use client';

import { useState } from 'react';
import { Plus, Search, MoreVertical, LayoutGrid, List, X } from 'lucide-react';

const initialProjects = [
  {
    id: '1',
    code: 'AU',
    title: 'Aurora Redesign',
    status: 'ACTIVE',
    description: 'Full visual overhaul of the core product experience.',
    tasks: 5,
    done: 1,
    progress: 20,
    color: 'bg-indigo-600',
    statusBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    members: ['SC', 'MV', 'ER'],
  },
  {
    id: '2',
    code: 'MO',
    title: 'Mobile App Launch',
    status: 'ACTIVE',
    description: 'Ship v1 of the native mobile app to app stores.',
    tasks: 4,
    done: 1,
    progress: 25,
    color: 'bg-pink-600',
    statusBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    members: ['DP', 'ML', 'DK'],
  },
  {
    id: '3',
    code: 'BI',
    title: 'Billing Migration',
    status: 'ON HOLD',
    description: 'Move billing infrastructure to the new provider.',
    tasks: 2,
    done: 0,
    progress: 0,
    color: 'bg-amber-500',
    statusBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    members: ['AS'],
  },
  {
    id: '4',
    code: 'ON',
    title: 'Onboarding Revamp',
    status: 'COMPLETED',
    description: 'Streamline new user onboarding flow.',
    tasks: 2,
    done: 2,
    progress: 100,
    color: 'bg-emerald-600',
    statusBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    members: ['PI', 'JS'],
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('');
  const [projects, setProjects] = useState(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('ACTIVE');

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProj = {
      id: Date.now().toString(),
      code: title.substring(0, 2).toUpperCase(),
      title,
      status,
      description: description || 'New team initiative project.',
      tasks: 0,
      done: 0,
      progress: 0,
      color: 'bg-purple-600',
      statusBg:
        status === 'ACTIVE'
          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
          : status === 'ON HOLD'
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      members: ['JS'],
    };

    setProjects([newProj, ...projects]);
    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(filter.toLowerCase()) ||
      p.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Projects</h1>
          <p className="text-xs text-gray-400 mt-0.5">Manage all your team's initiatives.</p>
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="text"
            placeholder="Filter projects..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#0e1422] border border-[#1a2333] rounded-xl pl-3 pr-8 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 w-48"
          />

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 py-2 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card rounded-2xl p-5 border border-[#1a2333] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${project.color} flex items-center justify-center font-bold text-xs text-white shadow-md`}
                  >
                    {project.code}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{project.title}</h3>
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border mt-1 ${project.statusBg}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <button aria-label="Project menu" className="text-gray-500 hover:text-gray-300">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-3 line-clamp-2">{project.description}</p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center space-x-4">
                  <div>
                    <span className="text-[10px] block uppercase text-gray-500 font-mono">Tasks</span>
                    <span className="font-bold text-white">{project.tasks}</span>
                  </div>
                  <div>
                    <span className="text-[10px] block uppercase text-gray-500 font-mono">Done</span>
                    <span className="font-bold text-white">{project.done}</span>
                  </div>
                </div>

                <div className="flex -space-x-1.5 overflow-hidden">
                  {project.members.map((mem, idx) => (
                    <div
                      key={idx}
                      className="inline-block h-6 w-6 rounded-full ring-2 ring-[#080a0f] bg-[#161f33] text-[9px] font-bold text-gray-300 flex items-center justify-center"
                    >
                      {mem}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="w-full bg-[#080a0f] h-1.5 rounded-full overflow-hidden border border-[#1a2333]">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono block text-right mt-1">
                  {project.progress}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#0e1422] border border-[#1a2333] rounded-2xl w-full max-w-md p-6 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between border-b border-[#1a2333] pb-3">
              <h3 className="text-base font-bold text-white">Create New Project</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-medium mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swasthik AI Engine"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#080a0f] border border-[#1a2333] rounded-xl p-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Brief summary of the project goals..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#080a0f] border border-[#1a2333] rounded-xl p-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-[#080a0f] border border-[#1a2333] rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="ON HOLD">ON HOLD</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-[#161f33] hover:bg-[#1f2c47] text-gray-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
