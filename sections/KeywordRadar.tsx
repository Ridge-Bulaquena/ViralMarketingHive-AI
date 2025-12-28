
import React from 'react';

const KeywordRadar: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Keyword Radar</h3>
    <div className="space-y-3">
      {[
        { kw: 'Autonomous Growth', pos: 3, ch: '+1' },
        { kw: 'AI Marketing Hub', pos: 12, ch: '+4' },
        { kw: 'Viral SaaS Engine', pos: 8, ch: '-1' },
      ].map((item, i) => (
        <div key={i} className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800/50">
          <span className="text-xs font-medium text-slate-300">{item.kw}</span>
          <div className="flex gap-2 items-center">
            <span className="text-[10px] font-mono text-white">#{item.pos}</span>
            <span className={`text-[10px] font-mono ${item.ch.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>{item.ch}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default KeywordRadar;
