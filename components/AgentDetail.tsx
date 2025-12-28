
import React from 'react';
import { Agent } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface AgentDetailProps {
  agent: Agent;
  onBack: () => void;
}

const AgentDetail: React.FC<AgentDetailProps> = ({ agent, onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <span>←</span> Back to Hive Explorer
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Hero Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl font-black">
              {agent.id}
            </div>
            
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter mb-4 border ${CATEGORY_COLORS[agent.category]}`}>
              {agent.category}
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4">{agent.name}</h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
              {agent.description}
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-mono">Uptime</span>
                <div className="text-xl font-bold text-emerald-400">99.98%</div>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-mono">Operations</span>
                <div className="text-xl font-bold text-indigo-400">1.2M+</div>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-mono">ROI Multiplier</span>
                <div className="text-xl font-bold text-rose-400">12.4x</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Neural Sub-Agents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(agent.subagents || ["Core Logic Processor", "Data Ingest Pipeline"]).map((sub, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 group hover:border-indigo-500/50 transition-all">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-mono text-xs">
                    0{i+1}
                  </div>
                  <div>
                    <div className="font-bold text-slate-200">{sub}</div>
                    <div className="text-xs text-slate-500">Autonomous Branch {agent.id}.{i}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Telemetry */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Live Telemetry
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs text-slate-500 uppercase font-mono">Processing Load</span>
                <span className="text-xs text-white font-mono">42%</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[42%]"></div>
              </div>
              
              <div className="flex justify-between items-end">
                <span className="text-xs text-slate-500 uppercase font-mono">Efficiency Rating</span>
                <span className="text-xs text-white font-mono">{agent.efficiency}%</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${agent.efficiency}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-64 overflow-hidden flex flex-col">
             <h3 className="font-bold text-white mb-4">Autonomous Decision Log</h3>
             <div className="flex-1 font-mono text-[10px] space-y-2 overflow-y-auto pr-2">
                <div className="text-slate-500">[{new Date().toLocaleTimeString()}] INITIATING_SEQUENCE_HIVE_7</div>
                <div className="text-indigo-400">>> DATA_MINER_FETCHING_SOCIAL_GRAPH</div>
                <div className="text-emerald-400">>> PATTERN_RECOGNIZED: HIGH_VELOCITY</div>
                <div className="text-slate-300">>> EXECUTING_REALLOCATION_V3</div>
                <div className="text-slate-500">[{new Date().toLocaleTimeString()}] OPTIMIZING_FOR_REVENUE</div>
                <div className="text-rose-400">>> FLAG: ANOMALY_DETECTED_IGNORE_SAFE</div>
                <div className="text-slate-500">[{new Date().toLocaleTimeString()}] CYCLE_COMPLETE</div>
             </div>
          </div>

          <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 transition-all">
             Manual Override / Config
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentDetail;
