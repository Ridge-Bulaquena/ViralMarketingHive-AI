
import React from 'react';

const NodeStatusGrid: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px] overflow-y-auto">
    <h3 className="font-bold text-slate-200 mb-4">Neural Cluster Status</h3>
    <div className="space-y-3">
      {['US-EAST-1', 'EU-WEST-2', 'AP-SOUTH-1', 'SA-EAST-1', 'ME-CENT-1'].map(node => (
        <div key={node} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-sm font-mono">{node}</span>
          </div>
          <span className="text-xs text-slate-500">2.4ms lat</span>
        </div>
      ))}
      <div className="p-4 text-center border-t border-slate-800 mt-4">
        <button className="text-xs text-indigo-400 hover:text-indigo-300 font-bold">REBALANCE LOAD</button>
      </div>
    </div>
  </div>
);

export default NodeStatusGrid;
