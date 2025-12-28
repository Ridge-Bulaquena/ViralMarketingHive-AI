
import React from 'react';

const ConversionFunnel: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="font-bold text-slate-200 mb-6">Omni-Channel Funnel</h3>
    <div className="space-y-1">
      <div className="h-10 bg-indigo-500/20 border-l-4 border-indigo-500 flex items-center px-4 justify-between">
        <span className="text-xs font-bold text-indigo-400 uppercase">Awareness</span>
        <span className="text-sm font-mono text-white">12.4M</span>
      </div>
      <div className="h-10 bg-cyan-500/20 border-l-4 border-cyan-500 flex items-center px-4 justify-between ml-4">
        <span className="text-xs font-bold text-cyan-400 uppercase">Interest</span>
        <span className="text-sm font-mono text-white">420K</span>
      </div>
      <div className="h-10 bg-emerald-500/20 border-l-4 border-emerald-500 flex items-center px-4 justify-between ml-8">
        <span className="text-xs font-bold text-emerald-400 uppercase">Intent</span>
        <span className="text-sm font-mono text-white">8.4K</span>
      </div>
      <div className="h-10 bg-orange-500/20 border-l-4 border-orange-500 flex items-center px-4 justify-between ml-12">
        <span className="text-xs font-bold text-orange-400 uppercase">Success</span>
        <span className="text-sm font-mono text-white">412</span>
      </div>
    </div>
  </div>
);

export default ConversionFunnel;
