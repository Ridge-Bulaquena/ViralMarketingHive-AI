
import React from 'react';

const TelephonySummary: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-orange-500/50 transition-colors h-full">
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">📞</div>
      <h3 className="font-bold text-sm text-slate-200">Voice AI Ops</h3>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Dials Logged</span>
        <span className="text-sm font-mono text-white">842</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Pick-up Rate</span>
        <span className="text-sm font-mono text-white">18.4%</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <div className="h-full bg-orange-500 w-[18%]"></div>
      </div>
      <p className="text-[10px] text-slate-500 italic">Dial Timing Optimizer currently targeting US West Coast leads.</p>
    </div>
  </div>
);

export default TelephonySummary;
