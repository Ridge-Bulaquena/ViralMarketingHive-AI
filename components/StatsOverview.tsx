
import React from 'react';
import { GrowthMetric } from '../types';

const StatsOverview: React.FC = () => {
  const stats: GrowthMetric[] = [
    { name: 'Total Reach', value: 1284000, change: 12.5, isPositive: true },
    { name: 'Leads Generated', value: 4832, change: 8.2, isPositive: true },
    { name: 'Active Agents', value: 95, change: 0, isPositive: true },
    { name: 'Daily Outreach', value: 45200, change: -2.1, isPositive: false },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors">
          <p className="text-slate-400 text-sm mb-1">{stat.name}</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold font-mono">
              {typeof stat.value === 'number' && stat.value > 1000 ? (stat.value / 1000).toFixed(1) + 'k' : stat.value}
            </h3>
            <span className={`text-xs font-medium px-2 py-1 rounded-lg ${stat.isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
              {stat.isPositive ? '↑' : '↓'} {Math.abs(stat.change)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;
