
import React from 'react';

const SentimentHeatmap: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Lead Sentiment</h3>
    <div className="grid grid-cols-5 gap-1">
      {[...Array(25)].map((_, i) => (
        <div 
          key={i} 
          className={`h-4 rounded-sm transition-all duration-500 ${
            i % 5 === 0 ? 'bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.3)]' : 
            i % 3 === 0 ? 'bg-indigo-500/60' : 'bg-slate-800'
          }`}
        ></div>
      ))}
    </div>
    <div className="mt-4 flex justify-between text-[10px] text-slate-500 font-mono">
      <span>Negative</span>
      <span>Neutral</span>
      <span>Positive</span>
    </div>
  </div>
);

export default SentimentHeatmap;
