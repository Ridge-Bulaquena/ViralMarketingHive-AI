
import React, { useState, useEffect } from 'react';
import { getMarketInsights } from './services/geminiService';

// The 25 sections of the front page, all in the root directory
import HeroSection from './HeroSection';
import GlobalReachMap from './GlobalReachMap';
import NodeStatusGrid from './NodeStatusGrid';
import SocialSummary from './SocialSummary';
import EmailSummary from './EmailSummary';
import MessagingSummary from './MessagingSummary';
import TelephonySummary from './TelephonySummary';
import SEOSummary from './SEOSummary';
import StrategySummary from './StrategySummary';
import IntelligenceFeed from './IntelligenceFeed';
import RevenueChart from './RevenueChart';
import DeliverabilityMonitor from './DeliverabilityMonitor';
import SentimentHeatmap from './SentimentHeatmap';
import KeywordRadar from './KeywordRadar';
import CallStream from './CallStream';
import ConversionFunnel from './ConversionFunnel';
import ContentCalendar from './ContentCalendar';
import AccountHealth from './AccountHealth';
import LinkPipeline from './LinkPipeline';
import FatigueTracker from './FatigueTracker';
import LabStatus from './LabStatus';
import LoadLatency from './LoadLatency';
import CorrectionLog from './CorrectionLog';
import WinAlerts from './WinAlerts';
import ActionFooter from './ActionFooter';

/**
 * Main Dashboard Component
 * Orchestrates 25 real-time data visualization sections
 */
const Dashboard: React.FC = () => {
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    // Load initial market intelligence from Gemini
    getMarketInsights().then(setInsights);
  }, []);

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-700">
      <div className="grid grid-cols-12 gap-6">
        {/* Row 1: High Level Strategy */}
        <div className="col-span-12"><HeroSection insights={insights} /></div>
        
        {/* Row 2: Infrastructure & Global Scale */}
        <div className="col-span-12 lg:col-span-8"><GlobalReachMap /></div>
        <div className="col-span-12 lg:col-span-4"><NodeStatusGrid /></div>

        {/* Row 3: Agent Performance Clusters */}
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><SocialSummary /></div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><EmailSummary /></div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><MessagingSummary /></div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><TelephonySummary /></div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><SEOSummary /></div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2"><StrategySummary /></div>

        {/* Row 4: Financials & Intelligence */}
        <div className="col-span-12 lg:col-span-7"><RevenueChart /></div>
        <div className="col-span-12 lg:col-span-5"><IntelligenceFeed /></div>

        {/* Row 5: Health & Sentiment Monitors */}
        <div className="col-span-12 md:col-span-6 lg:col-span-3"><DeliverabilityMonitor /></div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3"><SentimentHeatmap /></div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3"><KeywordRadar /></div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3"><CallStream /></div>

        {/* Row 6: Pipeline Visualization */}
        <div className="col-span-12 lg:col-span-4"><ConversionFunnel /></div>
        <div className="col-span-12 lg:col-span-8"><ContentCalendar /></div>

        {/* Row 7: Risk Management */}
        <div className="col-span-12 md:col-span-6"><AccountHealth /></div>
        <div className="col-span-12 md:col-span-6"><LinkPipeline /></div>

        {/* Row 8: Technical Logs */}
        <div className="col-span-12 lg:col-span-3"><FatigueTracker /></div>
        <div className="col-span-12 lg:col-span-3"><LabStatus /></div>
        <div className="col-span-12 lg:col-span-3"><LoadLatency /></div>
        <div className="col-span-12 lg:col-span-3"><CorrectionLog /></div>

        {/* Footer: Outcome Summaries */}
        <div className="col-span-12"><WinAlerts /></div>
        <div className="col-span-12"><ActionFooter /></div>
      </div>
    </div>
  );
};

export default Dashboard;
