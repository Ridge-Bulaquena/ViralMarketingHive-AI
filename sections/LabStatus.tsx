
import React from 'react';

const LabStatus: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-full">
    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">AI Lab (Exp)</h3>
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-lg font-bold text-white">84</span>
        <span className="text-[8px] text-slate-500">Live Experiments</span>
      </div>
      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  </div>
);

export default LabStatus;
