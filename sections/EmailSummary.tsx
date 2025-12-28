
import React from 'react';

const EmailSummary: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-emerald-500/50 transition-colors h-full">
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">✉️</div>
      <h3 className="font-bold text-sm text-slate-200">Email Outreach</h3>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Delivery Rate</span>
        <span className="text-sm font-mono text-white">99.2%</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Open Rate</span>
        <span className="text-sm font-mono text-white">42.1%</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <div className="h-full bg-emerald-500 w-[89%]"></div>
      </div>
      <p className="text-[10px] text-slate-500 italic">A/B Testing Autopilot has optimized 12 variant sets today.</p>
    </div>
  </div>
);

export default EmailSummary;
