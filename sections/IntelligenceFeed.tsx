
import React from 'react';

const IntelligenceFeed: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px] flex flex-col">
    <div className="flex items-center justify-between mb-6">
      <h3 className="font-bold text-slate-200">Intelligence Stream</h3>
      <div className="flex gap-2">
        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:200ms]"></div>
        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:400ms]"></div>
      </div>
    </div>
    <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
      {[
        "Gemini Strategy: Detected emerging AI narrative shift on Reddit r/marketing.",
        "Trend Discovery: Audio sample 'SynthWave-Alpha' reaching viral threshold in EU.",
        "Sentiment Analysis: User 'TechLead2024' expressed positive intent on LinkedIn thread.",
        "System: Budget reallocated. Strategy #42 prioritizing Instagram Reels scripts.",
        "A/B Testing: Header variant 'C' outperforming 'A' by 24% conversion lift.",
        "Global Status: Latency shift in Tokyo node. Rerouting Messaging agents to Osaka.",
      ].map((log, i) => (
        <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono leading-relaxed">
          <span className="text-indigo-500">[{new Date().toLocaleTimeString()}]</span> <span className="text-slate-300">{log}</span>
        </div>
      ))}
    </div>
  </div>
);

export default IntelligenceFeed;
