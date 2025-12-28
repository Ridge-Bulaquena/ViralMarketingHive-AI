
import React from 'react';

const ContentCalendar: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <div className="flex justify-between items-center mb-6">
      <h3 className="font-bold text-slate-200">Content Pipeline</h3>
      <div className="text-[10px] font-mono text-slate-500">Auto-Scheduling Active</div>
    </div>
    <div className="grid grid-cols-7 gap-3 h-40">
      {[...Array(14)].map((_, i) => (
        <div key={i} className={`rounded-xl border border-slate-800 p-2 flex flex-col justify-between ${i === 2 ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-slate-950/50'}`}>
          <span className="text-[9px] text-slate-500 font-mono">OCT {i+12}</span>
          {i % 3 === 0 && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>}
        </div>
      ))}
    </div>
  </div>
);

export default ContentCalendar;
