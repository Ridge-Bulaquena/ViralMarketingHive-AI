
import React from 'react';

const CallStream: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Call Stream</h3>
    <div className="flex items-center gap-3 mb-4">
      <div className="flex -space-x-2">
        <div className="w-6 h-6 rounded-full bg-slate-700 border border-slate-900"></div>
        <div className="w-6 h-6 rounded-full bg-slate-600 border border-slate-900"></div>
        <div className="w-6 h-6 rounded-full bg-slate-500 border border-slate-900"></div>
      </div>
      <span className="text-[10px] text-slate-400 font-mono">12 Live Calls</span>
    </div>
    <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
      <div className="flex justify-between text-[10px] font-mono mb-1">
        <span className="text-emerald-400">CONNECTING...</span>
        <span className="text-slate-500">Node_WA_3</span>
      </div>
      <div className="text-[11px] text-white font-medium truncate">Lead: John D. | Intent Score: 84%</div>
    </div>
  </div>
);

export default CallStream;
