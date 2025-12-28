
import React from 'react';

const StrategySummary: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-rose-500/50 transition-colors h-full">
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">🧠</div>
      <h3 className="font-bold text-sm text-slate-200">Neural Strategy</h3>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Active Plans</span>
        <span className="text-sm font-mono text-white">14</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Success Rate</span>
        <span className="text-sm font-mono text-emerald-400">94%</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <div className="h-full bg-rose-500 w-[94%]"></div>
      </div>
      <p className="text-[10px] text-slate-500 italic">Autonomous Planner shifted 20% budget to short-form video.</p>
    </div>
  </div>
);

export default StrategySummary;
