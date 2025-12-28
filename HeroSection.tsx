
import React from 'react';

const HeroSection: React.FC<{ insights: any[] }> = ({ insights }) => (
  <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-8 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
    <div className="relative z-10">
      <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">ViralHive Intelligence Core</h1>
      <p className="text-slate-400 max-w-2xl text-lg mb-8">
        Coordinating 95 autonomous agent clusters. Currently simulating the output of 2,140 human marketers.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.length > 0 ? insights.map((insight, i) => (
          <div key={i} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl hover:border-indigo-500 transition-colors">
            <div className="text-[10px] text-indigo-400 font-bold uppercase mb-1">AI INSIGHT #{i+1}</div>
            <div className="text-sm font-bold text-white mb-1">{insight.title}</div>
            <div className="text-xs text-slate-500">{insight.growth}</div>
          </div>
        )) : (
          <div className="col-span-3 py-4 text-center text-slate-600 animate-pulse">Syncing with global marketing graph...</div>
        )}
      </div>
    </div>
  </div>
);

export default HeroSection;
