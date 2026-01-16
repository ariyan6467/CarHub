"use client";
import React from 'react';
import { Play, Pause, Clock, CheckCircle2 } from 'lucide-react';

const MainDashboard = () => {
  return (
    <main className="grid grid-cols-12 gap-6">
      {/* Left Column: Profile & Stats */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6 hover:bg-black/40 transition-all">
          <div className="w-full aspect-square rounded-2xl bg-gray-800 mb-4 overflow-hidden border border-white/5">
            <img src="https://i.pravatar.cc/400?img=32" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-xl font-semibold">Lora Piterson</h2>
          <p className="text-gray-400 text-sm">UX/UI Designer</p>
          <div className="mt-4 inline-block px-4 py-2 bg-yellow-500 text-black rounded-full text-lg font-bold shadow-[0_0_20px_rgba(234,179,8,0.2)]">
            $1,200
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-4 space-y-2">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6">
            <h3 className="text-gray-400 text-xs tracking-widest uppercase mb-2">Work Progress</h3>
            <div className="text-3xl font-bold mb-6">6.1 h</div>
            <div className="flex items-end justify-between h-24 gap-2">
              {[40, 70, 45, 90, 65, 80, 30].map((h, i) => (
                <div key={i} className="flex-1 bg-white/10 rounded-full relative overflow-hidden">
                  <div style={{ height: `${h}%` }} className={`w-full absolute bottom-0 transition-all ${i === 4 ? 'bg-yellow-500' : 'bg-white/20'}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6 flex flex-col items-center justify-center">
             {/* Timer SVG from your previous code... */}
             <div className="text-center">
                <p className="text-2xl font-bold">02:35</p>
                <div className="flex gap-4 mt-4">
                  <Play size={18} className="text-yellow-500 cursor-pointer" />
                  <Pause size={18} className="text-white cursor-pointer" />
                </div>
             </div>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6">
          <h3 className="font-semibold text-lg mb-6">September 2024</h3>
          <div className="h-32 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5">
             <p className="text-gray-500 italic text-sm">Calendar Event Preview</p>
          </div>
        </div>
      </div>

      {/* Right Column: Tasks */}
      <div className="col-span-12 lg:col-span-3">
        <div className="bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6">
          <h3 className="font-semibold mb-6">Onboarding</h3>
          <div className="space-y-6">
             {/* Task list from your previous code... */}
             <p className="text-sm text-gray-400">Task items here...</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainDashboard;