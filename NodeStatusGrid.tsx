
import React from 'react';

const NodeStatusGrid: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px] overflow-y-auto">
    <h3 className="font-bold text-slate-200 mb-4">Neural Cluster Status</h3>
    <div className="space-y-3">
      {['US-EAST-1', 'EU-WEST-2', 'AP-SOUTH-1', 'SA-EAST-1', 'ME-CENT-1', 'US-WEST-2', 'EU-CENT-1'].map(node => (
        <div key={node} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 group hover:border-indigo-500/50">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="text-sm font-mono text-slate-300">{node}</span>
          </div>
          <span className="text-xs text-slate-500">{(Math.random() * 5).toFixed(1)}ms</span>
        </div>
      ))}
    </div>
  </div>
);

export default NodeStatusGrid;
