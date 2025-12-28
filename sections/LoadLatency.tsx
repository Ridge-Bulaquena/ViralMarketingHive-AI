
import React from 'react';

const LoadLatency: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-full">
    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">System Load</h3>
    <div className="flex items-end gap-1 h-8">
      {[...Array(12)].map((_, i) => (
        <div 
          key={i} 
          className="bg-indigo-500/30 flex-1 rounded-sm"
          style={{ height: `${Math.random() * 100}%` }}
        ></div>
      ))}
    </div>
    <div className="mt-2 text-[8px] text-slate-600 font-mono">AVG_LATENCY: 12.4ms</div>
  </div>
);

export default LoadLatency;
