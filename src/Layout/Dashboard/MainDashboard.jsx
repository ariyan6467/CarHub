import React from 'react';
import { 
  Settings, Bell, Play, Pause, Clock, CheckCircle2 
} from 'lucide-react';
import Logo from '../../components/Logo';

const MainDashboard = () => {
  return (
    // Updated background to match hero charcoal/black tones
    <div className="min-h-screen w-full bg-[#0a0a0a] text-gray-100 font-sans p-6 relative overflow-hidden">
      
      {/* --- REPLACED: HERO STYLE BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
          alt="Luxury Car Background"
          className="w-full h-full object-cover opacity-30 scale-105 animate-pulse"
          style={{ animationDuration: '15s' }} // Slower pulse for dashboard to be less distracting
        />
        {/* Dark overlays to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/80"></div>
      </div>
      {/* -------------------------------------- */}

      {/* Top Navigation - Added z-10 and slightly more blur */}
      <header className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-8">
          <Logo></Logo>
          <nav className="hidden md:flex items-center bg-white/5 backdrop-blur-xl rounded-full px-2 py-1 border border-white/10">
            {['Dashboard', 'People', 'Hiring', 'Devices', 'Apps', 'Salary', 'Calendar', 'Reviews'].map((item, i) => (
              <button key={item} className={`px-4 py-1.5 rounded-full text-sm transition ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}>
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:border-yellow-500/50 transition-colors"><Settings size={18} /></button>
          <button className="p-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:border-yellow-500/50 transition-colors"><Bell size={18} /></button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 border-2 border-white/20" />
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="grid grid-cols-12 gap-6 relative z-10">
        
        {/* Left Column: Profile & Stats */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 overflow-hidden relative group">
            <div className="relative z-10">
              <div className="w-full aspect-square rounded-2xl bg-gray-800 mb-4 overflow-hidden border border-white/5">
                <img src="/api/placeholder/400/400" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-xl font-semibold">Lora Piterson</h2>
              <p className="text-gray-400 text-sm">UX/UI Designer</p>
              <div className="mt-4 inline-block px-4 py-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-lg font-bold">
                $1,200
              </div>
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-4 space-y-2">
            {['Pension contributions', 'Devices', 'Compensation Summary', 'Employee Benefits'].map((item) => (
              <div key={item} className="flex justify-between items-center p-3 hover:bg-white/5 rounded-xl cursor-pointer transition">
                <span className="text-sm text-gray-300">{item}</span>
                <span className="text-gray-500">›</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Column: Progress & Calendar */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Progress Card */}
            <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-gray-400 text-sm">Progress</h3>
                  <div className="text-3xl font-bold">6.1 h</div>
                  <p className="text-xs text-gray-500">Work Time this week</p>
                </div>
                <button className="p-2 bg-white/5 rounded-full rotate-45">↑</button>
              </div>
              <div className="flex items-end justify-between h-24 gap-2">
                {[40, 70, 45, 90, 65, 80, 30].map((h, i) => (
                  <div key={i} className="flex-1 bg-white/10 rounded-full relative overflow-hidden group">
                    <div style={{ height: `${h}%` }} className={`w-full absolute bottom-0 transition-all ${i === 4 ? 'bg-yellow-500' : 'bg-white/20 group-hover:bg-white/40'}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Time Tracker */}
            <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 flex flex-col items-center justify-center">
                <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="376.8" strokeDashoffset="100" className="text-yellow-500" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold">02:35</span>
                    <span className="text-[10px] text-gray-500 uppercase">Work Time</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="p-2 bg-white/10 rounded-full hover:bg-yellow-500/20 transition-colors"><Play size={16} fill="currentColor" className="text-yellow-500" /></button>
                  <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Pause size={16} fill="white" /></button>
                </div>
            </div>
          </div>

          {/* Calendar Section */}
          <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">September 2024</h3>
              <div className="flex gap-4 text-sm text-gray-400">
                <span>August</span>
                <span className="text-yellow-500">September</span>
                <span>October</span>
              </div>
            </div>
            <div className="space-y-4">
                <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="relative h-24 bg-white/5 rounded-2xl p-4 border border-white/5">
                  <div className="absolute left-1/4 top-2 right-4 bg-zinc-800/80 backdrop-blur-md border border-white/10 rounded-xl p-3 flex items-center gap-3">
                     <div className="flex -space-x-2">
                       <div className="w-6 h-6 rounded-full bg-yellow-500 border border-black" />
                       <div className="w-6 h-6 rounded-full bg-zinc-600 border border-black" />
                     </div>
                     <div>
                       <p className="text-xs font-medium">Weekly Team Sync</p>
                       <p className="text-[10px] text-gray-500">Discuss progress on projects</p>
                     </div>
                  </div>
                </div>
            </div>
          </div>
        </div>

        {/* Right Column: Onboarding & Tasks */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Onboarding</h3>
              <span className="text-2xl font-bold text-yellow-500">18%</span>
            </div>
            <div className="flex h-3 gap-1 mb-6">
              <div className="w-[30%] bg-yellow-500 rounded-full" />
              <div className="w-[25%] bg-zinc-700 rounded-full" />
              <div className="w-[45%] bg-zinc-800 rounded-full" />
            </div>

            <div className="bg-black/40 border border-white/5 rounded-[24px] p-5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Onboarding Task</span>
                <span className="text-gray-400">2/8</span>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Interview', time: 'Sep 13, 08:30', done: true },
                  { title: 'Team Meeting', time: 'Sep 13, 10:30', done: true },
                  { title: 'Project Update', time: 'Sep 13, 13:00', done: false },
                  { title: 'Discuss Q3 Goals', time: 'Sep 13, 14:45', done: false },
                ].map((task, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${task.done ? 'bg-yellow-500/20' : 'bg-white/5'}`}>
                        <Clock size={14} className={task.done ? 'text-yellow-500' : 'text-gray-500'} />
                      </div>
                      <div>
                        <p className={`text-xs ${task.done ? 'text-white' : 'text-gray-400'}`}>{task.title}</p>
                        <p className="text-[10px] text-gray-600">{task.time}</p>
                      </div>
                    </div>
                    {task.done && <CheckCircle2 size={16} className="text-yellow-500" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainDashboard;