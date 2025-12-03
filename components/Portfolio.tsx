import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Holding, AssetClass } from '../types';
import { COLORS } from '../constants';
import { Plus, Search, MoreHorizontal } from 'lucide-react';

interface PortfolioProps {
  holdings: Holding[];
}

const Portfolio: React.FC<PortfolioProps> = ({ holdings }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Prepare data for Pie Chart (Asset Allocation)
  const allocationData = holdings.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.assetClass);
    const value = curr.quantity * curr.currentPrice;
    if (existing) {
      existing.value += value;
    } else {
      acc.push({ name: curr.assetClass, value });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const filteredHoldings = holdings.filter(h => 
    h.ticker.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 fade-in pb-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Portfolio</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium">
          <Plus size={18} />
          <span>Add Holding</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Chart */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Asset Allocation</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="lg:col-span-2 bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Current Holdings</h3>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search ticker..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg pl-9 pr-4 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-400 text-sm border-b border-slate-700">
                  <th className="font-medium py-3 pl-2">Asset</th>
                  <th className="font-medium py-3">Price</th>
                  <th className="font-medium py-3">Balance</th>
                  <th className="font-medium py-3">Avg. Cost</th>
                  <th className="font-medium py-3">Return</th>
                  <th className="font-medium py-3 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHoldings.map((h) => {
                   const totalValue = h.quantity * h.currentPrice;
                   const totalCost = h.quantity * h.avgCost;
                   const gainLoss = totalValue - totalCost;
                   const gainLossPercent = ((gainLoss / totalCost) * 100).toFixed(2);
                   
                   return (
                    <tr key={h.id} className="group hover:bg-slate-700/30 transition-colors border-b border-slate-800/50 last:border-0">
                      <td className="py-4 pl-2">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${
                            h.assetClass === AssetClass.EQUITY ? 'bg-blue-500/20 text-blue-400' :
                            h.assetClass === AssetClass.CRYPTO ? 'bg-orange-500/20 text-orange-400' :
                            'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {h.ticker.slice(0, 1)}
                          </div>
                          <div>
                            <div className="font-bold text-white">{h.ticker}</div>
                            <div className="text-xs text-slate-500">{h.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-slate-300">${h.currentPrice.toLocaleString()}</td>
                      <td className="py-4 font-medium text-white">${totalValue.toLocaleString()}</td>
                      <td className="py-4 text-slate-400">${h.avgCost.toLocaleString()}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${gainLoss >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                          {gainLoss >= 0 ? '+' : ''}{gainLossPercent}%
                        </span>
                      </td>
                      <td className="py-4 text-right pr-2">
                        <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-white transition-colors">
                          <MoreHorizontal size={16} />
                        </button>
                      </td>
                    </tr>
                   );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;