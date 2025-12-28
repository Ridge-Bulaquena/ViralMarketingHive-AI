
import React from 'react';

const WinAlerts: React.FC = () => (
  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 h-full flex items-center justify-between group hover:bg-emerald-500/10 transition-colors">
    <div className="flex items-center gap-4">
      <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">🏆</div>
      <div>
        <h3 className="font-bold text-white">Recent Conversion</h3>
        <p className="text-sm text-slate-400">Enterprise Lead 'SolarTech Corp' just converted via Messaging Agent #42.</p>
      </div>
    </div>
    <div className="text-right">
      <div className="text-xs text-slate-500 uppercase font-mono">Value</div>
      <div className="text-xl font-bold text-emerald-400 font-mono">$12,400</div>
    </div>
  </div>
);

export default WinAlerts;
