
export interface Agent {
  id: number;
  name: string;
  description: string;
  category: AgentCategory;
  subagents?: string[];
  status: 'active' | 'idle' | 'executing' | 'optimizing';
  efficiency: number;
}

export type AgentCategory = 
  | 'Social Media & Virality'
  | 'Email & Outreach'
  | 'Messaging & Chat'
  | 'Telephony & SMS'
  | 'SEO & Authority'
  | 'Strategy & Learning';

export interface Activity {
  id: string;
  timestamp: Date;
  agentName: string;
  action: string;
  outcome: string;
  category: AgentCategory;
}

export interface GrowthMetric {
  name: string;
  value: number;
  change: number;
  isPositive: boolean;
}
