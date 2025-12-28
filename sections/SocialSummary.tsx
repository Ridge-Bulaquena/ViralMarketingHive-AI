
import React from 'react';

const SocialSummary: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 transition-colors h-full">
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">📱</div>
      <h3 className="font-bold text-sm text-slate-200">Social Virality</h3>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Impressions</span>
        <span className="text-sm font-mono text-white">4.2M</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Engagement</span>
        <span className="text-sm font-mono text-emerald-400">12.4%</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <div className="h-full bg-indigo-500 w-[65%]"></div>
      </div>
      <p className="text-[10px] text-slate-500 italic">"Trend Discovery Agent" currently monitoring 42 high-velocity hashtags.</p>
    </div>
  </div>
);

export default SocialSummary;
