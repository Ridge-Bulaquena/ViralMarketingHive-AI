
import React from 'react';

const LinkPipeline: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
    <h3 className="font-bold text-slate-200 mb-6">Link Building Pipeline</h3>
    <div className="space-y-4">
      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-500">Negotiation</span>
        <div className="w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-purple-500 w-[80%]"></div>
        </div>
        <span className="font-mono text-white">42 Active</span>
      </div>
      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-500">Drafting</span>
        <div className="w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-purple-400 w-[40%]"></div>
        </div>
        <span className="font-mono text-white">18 Active</span>
      </div>
      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-500">Published</span>
        <div className="w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 w-[100%]"></div>
        </div>
        <span className="font-mono text-white">124 Total</span>
      </div>
    </div>
  </div>
);

export default LinkPipeline;
