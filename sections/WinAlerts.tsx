
import React from 'react';

const WinAlerts: React.FC = () => (
  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 h-full flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="text-3xl">🏆</div>
      <div>
        <h3 className="font-bold text-white">Recent High-Value Win</h3>
        <p className="text-sm text-slate-400">Enterprise Lead 'SolarTech Corp' just converted via Messaging Agent #42.</p>
      </div>
    </div>
    <div className="text-right">
      <div className="text-xs text-slate-500 uppercase">Est. Value</div>
      <div className="text-xl font-bold text-emerald-400">$12,400</div>
    </div>
  </div>
);

export default WinAlerts;
