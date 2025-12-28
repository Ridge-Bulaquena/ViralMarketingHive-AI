
import React from 'react';

const GlobalReachMap: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px] flex flex-col">
    <div className="flex justify-between mb-4">
      <h3 className="font-bold text-slate-200">Global Infrastructure Nodes</h3>
      <span className="text-xs text-emerald-400 font-mono">24 Server Clusters Online</span>
    </div>
    <div className="flex-1 bg-slate-950 rounded-xl relative overflow-hidden flex items-center justify-center">
      {/* Simulation of a map with particles */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="text-slate-700 text-6xl font-black">WORLD_VIEW_MAP</div>
      {/* Animated dots */}
      {[...Array(12)].map((_, i) => (
        <div key={i} 
          className="absolute w-2 h-2 bg-indigo-500 rounded-full animate-ping"
          style={{ 
            top: `${Math.random() * 80 + 10}%`, 
            left: `${Math.random() * 80 + 10}%`,
            animationDelay: `${Math.random() * 2}s` 
          }}
        ></div>
      ))}
    </div>
  </div>
);

export default GlobalReachMap;
