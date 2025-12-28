
import React from 'react';

const MessagingSummary: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-cyan-500/50 transition-colors h-full">
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">💬</div>
      <h3 className="font-bold text-sm text-slate-200">Messaging Hub</h3>
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Conversations</span>
        <span className="text-sm font-mono text-white">1,402</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500">Avg Sentiment</span>
        <span className="text-sm font-mono text-emerald-400">Positive</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <div className="h-full bg-cyan-500 w-[72%]"></div>
      </div>
      <p className="text-[10px] text-slate-500 italic">Rapport Builder Agent successfully humanized 420 LinkedIn DMs.</p>
    </div>
  </div>
);

export default MessagingSummary;
