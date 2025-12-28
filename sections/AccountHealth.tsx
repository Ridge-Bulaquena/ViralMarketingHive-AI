
import React from 'react';

const AccountHealth: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="font-bold text-slate-200 mb-6">Platform Account Health</h3>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {['LinkedIn', 'Instagram', 'Twitter', 'TikTok'].map(platform => (
        <div key={platform} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col items-center">
          <span className="text-xs font-bold text-slate-400 mb-2">{platform}</span>
          <div className="text-emerald-400 font-mono text-lg font-bold">100%</div>
          <div className="text-[8px] text-slate-600 uppercase mt-1">SAFE_ZONE</div>
        </div>
      ))}
    </div>
  </div>
);

export default AccountHealth;
