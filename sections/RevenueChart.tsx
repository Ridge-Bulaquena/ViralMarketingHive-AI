
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { n: '01', v: 4500 }, { n: '02', v: 5200 }, { n: '03', v: 4800 },
  { n: '04', v: 6100 }, { n: '05', v: 7200 }, { n: '06', v: 8400 },
  { n: '07', v: 9100 },
];

const RevenueChart: React.FC = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px]">
    <h3 className="font-bold text-slate-200 mb-6">Revenue Growth Attribution</h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis dataKey="n" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
          <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#020617', border: 'none', borderRadius: '8px' }} />
          <Area type="monotone" dataKey="v" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <div className="flex justify-around mt-4">
      <div className="text-center">
        <div className="text-[10px] text-slate-500 uppercase">Avg CPC</div>
        <div className="text-lg font-bold text-white">$0.42</div>
      </div>
      <div className="text-center">
        <div className="text-[10px] text-slate-500 uppercase">LTV Prediction</div>
        <div className="text-lg font-bold text-white">$1,240</div>
      </div>
    </div>
  </div>
);

export default RevenueChart;
