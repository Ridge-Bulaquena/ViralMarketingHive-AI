
import React from 'react';

const ActionFooter: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
    <div className="flex flex-col">
      <h3 className="font-bold text-white">System Autonomy: Level 4</h3>
      <p className="text-xs text-slate-500">Autonomous planning, execution, and correction active. No human required.</p>
    </div>
    <div className="flex gap-4 w-full md:w-auto">
      <button className="flex-1 md:flex-none px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all font-medium text-sm border border-slate-700">
        Pause Hive
      </button>
      <button className="flex-1 md:flex-none px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all font-medium text-sm shadow-lg shadow-indigo-600/30">
        Initiate Scale Sequence
      </button>
    </div>
  </div>
);

export default ActionFooter;
