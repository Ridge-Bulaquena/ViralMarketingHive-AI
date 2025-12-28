
import React, { useState } from 'react';
import { ALL_AGENTS, CATEGORY_COLORS } from '../constants';
import { Agent, AgentCategory } from '../types';

interface AgentGridProps {
  onSelectAgent: (agent: Agent) => void;
}

const AgentGrid: React.FC<AgentGridProps> = ({ onSelectAgent }) => {
  const [filter, setFilter] = useState<AgentCategory | 'All'>('All');
  const [search, setSearch] = useState('');

  const categories: (AgentCategory | 'All')[] = [
    'All',
    'Social Media & Virality',
    'Email & Outreach',
    'Messaging & Chat',
    'Telephony & SMS',
    'SEO & Authority',
    'Strategy & Learning'
  ];

  const filteredAgents = ALL_AGENTS.filter(agent => {
    const matchesFilter = filter === 'All' || agent.category === filter;
    const matchesSearch = agent.name.toLowerCase().includes(search.toLowerCase()) || 
                          agent.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white">ViralHive Directory</h2>
          <p className="text-slate-400">Explore and manage the 95 autonomous agent nodes.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Search agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-lg shadow-indigo-600/20 whitespace-nowrap">
            Deploy New Cluster
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              filter === cat 
              ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20' 
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAgents.map((agent) => (
          <div 
            key={agent.id} 
            onClick={() => onSelectAgent(agent)}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 hover:scale-[1.02] transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-3">
               <span className="text-[10px] font-mono text-slate-500">ID #{agent.id}</span>
               <div className={`w-1.5 h-1.5 rounded-full ${agent.status === 'active' ? 'bg-emerald-500' : 'bg-orange-500'} animate-pulse`}></div>
            </div>
            
            <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors line-clamp-1">{agent.name}</h3>
            <p className="text-slate-400 text-xs mb-4 line-clamp-2 h-8">{agent.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
               <span className={`text-[9px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded border ${CATEGORY_COLORS[agent.category]}`}>
                 {agent.category.split(' & ')[0]}
               </span>
               <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-500 font-mono">EF:</span>
                  <span className="text-xs font-bold text-white font-mono">{agent.efficiency}%</span>
               </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredAgents.length === 0 && (
        <div className="py-20 text-center bg-slate-900 border border-dashed border-slate-800 rounded-3xl">
          <p className="text-slate-500">No agents found matching your query.</p>
        </div>
      )}
    </div>
  );
};

export default AgentGrid;
