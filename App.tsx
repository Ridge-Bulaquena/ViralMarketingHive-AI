
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import AgentGrid from './AgentGrid';
import ChatInterface from './ChatInterface';
import AgentDetail from './AgentDetail';
import ActivityFeed from './ActivityFeed';
import { Agent } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent);
  };

  const closeAgentDetail = () => {
    setSelectedAgent(null);
  };

  const renderContent = () => {
    if (selectedAgent) {
      return <AgentDetail agent={selectedAgent} onBack={closeAgentDetail} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'agents':
        return <AgentGrid onSelectAgent={handleAgentSelect} />;
      case 'strategy':
        return (
          <div className="max-w-4xl mx-auto py-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-2">Neural Strategy Consultant</h2>
              <p className="text-slate-400">Interact directly with the ViralHive AI brain to refine your outreach strategies.</p>
            </div>
            <ChatInterface />
          </div>
        );
      case 'outreach':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-180px)]">
             <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-4xl mb-6">📨</div>
                <h2 className="text-2xl font-bold text-white mb-2">Omni-Channel Outreach</h2>
                <p className="text-slate-400 max-w-sm mb-6">Manage thousands of simultaneous conversations across Email, DM, SMS, and Voice.</p>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="block text-slate-500 text-xs mb-1">Queue Size</span>
                    <span className="text-xl font-bold text-indigo-400">12,402</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="block text-slate-500 text-xs mb-1">Conversion Rate</span>
                    <span className="text-xl font-bold text-emerald-400">4.8%</span>
                  </div>
                </div>
             </div>
             <ActivityFeed />
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Core Infrastructure Settings</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <h4 className="font-semibold text-slate-200">Autonomous Mode</h4>
                  <p className="text-xs text-slate-500">Allow AI to reallocate budget between channels</p>
                </div>
                <div className="w-12 h-6 bg-indigo-600 rounded-full flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                </div>
              </div>
              <div className="pt-4">
                <h4 className="font-semibold text-slate-200 mb-2">Platform Connection Status</h4>
                <div className="grid grid-cols-2 gap-3">
                  {['LinkedIn', 'Instagram', 'Twitter', 'TikTok', 'Google Search', 'Twilio'].map(p => (
                    <div key={p} className="flex items-center gap-2 text-sm text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-800">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setSelectedAgent(null); }} />
      <main className="flex-1 p-8 overflow-y-auto overflow-x-hidden">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              {selectedAgent ? selectedAgent.name : (activeTab.charAt(0).toUpperCase() + activeTab.slice(1))}
            </h1>
            <p className="text-slate-400 mt-1">Autonomous Growth Cycle #2,842 • Status: Optimizing</p>
          </div>
          <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 px-4 py-2 rounded-2xl">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 font-mono uppercase">Account Health</span>
              <span className="text-sm font-bold text-emerald-400">Excellent (98.4%)</span>
            </div>
            <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/30 rounded-full flex items-center justify-center text-xl">
              👤
            </div>
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
