import React, { useEffect, useState } from 'react';
import { FinancialGoal } from '../types';
import { Target, Calendar, TrendingUp, Sparkles, Loader2, FileText } from 'lucide-react';
import { generateTaxInsights } from '../services/geminiService';
import { MOCK_HOLDINGS } from '../constants';

interface GoalsProps {
  goals: FinancialGoal[];
}

const Goals: React.FC<GoalsProps> = ({ goals }) => {
  const [taxTips, setTaxTips] = useState<string[]>([]);
  const [loadingTax, setLoadingTax] = useState(true);

  useEffect(() => {
    const fetchTax = async () => {
      setLoadingTax(true);
      const tips = await generateTaxInsights(MOCK_HOLDINGS);
      setTaxTips(tips);
      setLoadingTax(false);
    };
    fetchTax();
  }, []);

  return (
    <div className="space-y-6 fade-in pb-10">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-bold text-white">Goals & Planning</h1>
           <p className="text-slate-400">Track your progress towards financial freedom.</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-medium">
          Create Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 relative overflow-hidden group hover:border-blue-500/50 transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target size={64} className="text-blue-500" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-1">{goal.name}</h3>
                <div className="flex items-center text-slate-400 text-sm mb-4">
                   <Calendar size={14} className="mr-1" />
                   <span>Target: {new Date(goal.deadline).toLocaleDateString()}</span>
                </div>
                
                <div className="flex items-end justify-between mb-2">
                   <span className="text-2xl font-bold text-white">${goal.currentAmount.toLocaleString()}</span>
                   <span className="text-sm text-slate-400">of ${goal.targetAmount.toLocaleString()}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-slate-700 rounded-full h-3 mb-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-emerald-400 h-3 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                  <div className="text-sm">
                    <p className="text-slate-500">Monthly SIP</p>
                    <p className="text-white font-semibold">${goal.monthlyContribution}</p>
                  </div>
                   <div className="text-sm text-right">
                    <p className="text-slate-500">On Track?</p>
                    <p className="text-emerald-400 font-semibold flex items-center justify-end">
                      <TrendingUp size={14} className="mr-1" /> Yes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tax Section */}
      <div className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 p-8 opacity-5 pointer-events-none">
            <FileText size={200} className="text-white" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">AI Tax Architect</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <p className="text-slate-400 mb-6">Analyzing your specific holdings (VTI, BTC, AAPL) for tax efficiency and harvesting opportunities.</p>
                {loadingTax ? (
                    <div className="flex items-center gap-3 text-slate-500">
                        <Loader2 className="animate-spin" /> Generating tax report...
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {taxTips.map((tip, idx) => (
                            <li key={idx} className="flex items-start bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                <div className="bg-emerald-500/10 p-2 rounded-lg mr-3 mt-1 shrink-0">
                                    <TrendingUp className="text-emerald-400" size={16} />
                                </div>
                                <div>
                                    <p className="text-slate-200 text-sm leading-relaxed">{tip}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            
            <div className="bg-slate-950/50 rounded-xl p-6 border border-slate-800 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-white font-semibold">Projected Liability</h4>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">FY 2024-25</span>
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Short-term Gains</span>
                        <span className="text-red-400">$3,200</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Long-term Gains</span>
                        <span className="text-yellow-400">$12,450</span>
                    </div>
                    <div className="h-px bg-slate-800 my-2"></div>
                    <div className="flex justify-between font-bold">
                        <span className="text-white">Est. Tax</span>
                        <span className="text-white">$2,150</span>
                    </div>
                </div>
                <button className="w-full mt-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                    <FileText size={16} /> Download Full Report
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goals;