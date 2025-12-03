import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Activity, Zap } from 'lucide-react';
import { PortfolioSummary } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { generateMarketOutlook } from '../services/geminiService';

interface DashboardProps {
  summary: PortfolioSummary;
}

// Mock chart data for history
const data = [
  { name: 'Jan', value: 40000 },
  { name: 'Feb', value: 42000 },
  { name: 'Mar', value: 41000 },
  { name: 'Apr', value: 44000 },
  { name: 'May', value: 43500 },
  { name: 'Jun', value: 46000 },
  { name: 'Jul', value: 48000 },
];

const StatCard: React.FC<{ label: string; value: string; change?: number; icon: React.ElementType }> = ({ label, value, change, icon: Icon }) => (
  <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      </div>
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
    </div>
    {change !== undefined && (
      <div className={`mt-4 flex items-center text-sm ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
        {change >= 0 ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
        <span className="font-semibold">{Math.abs(change).toFixed(2)}%</span>
        <span className="text-slate-500 ml-2">vs last month</span>
      </div>
    )}
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ summary }) => {
  const [marketOutlook, setMarketOutlook] = useState<string>('Analyzing market sentiment...');

  useEffect(() => {
    generateMarketOutlook().then(setMarketOutlook);
  }, []);

  return (
    <div className="space-y-6 fade-in pb-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, Alex. Here's your financial overview.</p>
        </div>
        <div className="hidden md:block text-right">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">AI INSIGHT</span>
            <div className="mt-1 bg-blue-900/20 border border-blue-500/20 text-blue-100 px-4 py-2 rounded-lg text-sm max-w-md backdrop-blur-md">
                <Zap className="w-3 h-3 inline mr-2 text-yellow-400" />
                {marketOutlook}
            </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Total Balance" 
          value={`$${summary.totalValue.toLocaleString()}`} 
          change={summary.dayChangePercent} 
          icon={DollarSign} 
        />
        <StatCard 
          label="Unrealized P/L" 
          value={`$${summary.unrealizedPL.toLocaleString()}`} 
          change={summary.unrealizedPLPercent} // Using PL% as change proxy
          icon={Activity} 
        />
        <StatCard 
          label="Est. Monthly Div" 
          value="$340.50" 
          icon={Zap} 
        />
        <StatCard 
          label="Free Cash" 
          value="$12,450" 
          icon={DollarSign} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 min-h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-6">Portfolio Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center">
              Add Transaction
            </button>
            <button className="w-full py-3 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center">
              View Tax Report
            </button>
            <div className="pt-4 border-t border-slate-700">
               <h4 className="text-sm font-medium text-slate-400 mb-2">Watchlist</h4>
               <ul className="space-y-2">
                 <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-700/50 rounded cursor-pointer">
                    <span className="font-bold text-white">NVDA</span>
                    <span className="text-emerald-400">+2.4%</span>
                 </li>
                 <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-700/50 rounded cursor-pointer">
                    <span className="font-bold text-white">TSLA</span>
                    <span className="text-red-400">-1.2%</span>
                 </li>
                 <li className="flex justify-between items-center text-sm p-2 hover:bg-slate-700/50 rounded cursor-pointer">
                    <span className="font-bold text-white">AMD</span>
                    <span className="text-emerald-400">+0.8%</span>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;