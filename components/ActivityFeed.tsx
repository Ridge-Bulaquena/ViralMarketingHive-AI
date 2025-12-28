
import React, { useState, useEffect } from 'react';
import { Activity } from '../types';
import { CATEGORY_COLORS } from '../constants';

const ActivityFeed: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  // Fix: Renamed 'name' to 'agentName' to match the Activity interface defined in types.ts
  const mockActions = [
    { agentName: 'Trend Discovery Agent', action: 'Detected high velocity trend', outcome: '#AI_Growth spiking on TikTok', category: 'Social Media & Virality' },
    { agentName: 'Cold Email Copy Agent', action: 'Generated 50 variant A/B tests', outcome: 'Deliverability score 99.2%', category: 'Email & Outreach' },
    { agentName: 'DM Outreach Agent', action: 'Initiated conversation sequence', outcome: '3 qualified leads booked', category: 'Messaging & Chat' },
    { agentName: 'SEO ROI Engine', action: 'Calculated keyword difficulty', outcome: 'Reprioritizing backlink outreach', category: 'SEO & Authority' },
    { agentName: 'Autonomous Planner', action: 'Reallocating bandwidth', outcome: 'Shifted focus to LinkedIn DMs', category: 'Strategy & Learning' },
  ];

  useEffect(() => {
    // Generate initial set
    const initial = Array.from({ length: 8 }).map((_, i) => ({
      id: Math.random().toString(36),
      timestamp: new Date(Date.now() - i * 1000 * 60 * 5),
      ...mockActions[Math.floor(Math.random() * mockActions.length)]
    } as Activity));
    setActivities(initial);

    const interval = setInterval(() => {
      const newActivity = {
        id: Math.random().toString(36),
        timestamp: new Date(),
        ...mockActions[Math.floor(Math.random() * mockActions.length)]
      } as Activity;
      setActivities(prev => [newActivity, ...prev].slice(0, 15));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center">
        <h3 className="font-bold text-white">Live Execution Feed</h3>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-[10px] text-slate-400 font-mono uppercase">Streaming</span>
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
        {activities.map((act) => (
          <div key={act.id} className="p-3 bg-slate-950/50 rounded-lg border-l-2 border-slate-800 hover:border-indigo-500 transition-colors">
            <div className="flex justify-between items-start mb-1">
              <span className="text-slate-500">{act.timestamp.toLocaleTimeString()}</span>
              {/* Fix: Accessing 'agentName' instead of 'name' as defined in the Activity type */}
              <span className={`px-1.5 py-0.5 rounded ${CATEGORY_COLORS[act.category].replace('border', 'bg')}`}>
                {act.agentName}
              </span>
            </div>
            <div className="text-slate-300">
              <span className="text-indigo-400">$ </span> 
              {act.action} <span className="text-slate-500">→</span> <span className="text-emerald-400">{act.outcome}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
