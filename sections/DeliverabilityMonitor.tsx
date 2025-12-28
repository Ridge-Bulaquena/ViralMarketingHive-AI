
import React from 'react';

const DeliverabilityMonitor: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Inbox Health</h3>
    <div className="flex flex-col items-center justify-center h-full pb-6">
      <div className="relative w-24 h-24 mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
          <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="264" strokeDashoffset="26" className="text-emerald-500" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-xl text-white">91%</div>
      </div>
      <div className="text-center">
        <div className="text-sm font-bold text-white">Deliverability Score</div>
        <div className="text-[10px] text-emerald-400 font-mono mt-1">SENDER_SCORE: 98/100</div>
      </div>
    </div>
  </div>
);

export default DeliverabilityMonitor;
