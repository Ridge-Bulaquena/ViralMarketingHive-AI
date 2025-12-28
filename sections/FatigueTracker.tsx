
import React from 'react';

const FatigueTracker: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-full">
    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Creative Fatigue</h3>
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 w-[12%]"></div>
        </div>
        <span className="text-[10px] font-mono text-slate-300">Campaign Alpha</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div className="h-full bg-orange-500 w-[78%]"></div>
        </div>
        <span className="text-[10px] font-mono text-slate-300">Video Variant 4</span>
      </div>
    </div>
  </div>
);

export default FatigueTracker;
