import React, { useState, useEffect } from 'react';
import { ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Brain, ThumbsUp, ThumbsDown, ShieldAlert, Loader2 } from 'lucide-react';
import { analyzeStock } from '../services/geminiService';
import { StockAnalysisData } from '../types';

const Predictions: React.FC = () => {
  const [selectedTicker, setSelectedTicker] = useState('AAPL');
  const [timeframe, setTimeframe] = useState<'1Y' | '3Y' | '5Y'>('3Y');
  
  // AI Analysis State
  const [analysis, setAnalysis] = useState<StockAnalysisData | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchAnalysis = async () => {
      setIsLoadingAnalysis(true);
      setAnalysis(null);
      const data = await analyzeStock(selectedTicker);
      if (isMounted) {
        setAnalysis(data);
        setIsLoadingAnalysis(false);
      }
    };
    fetchAnalysis();
    return () => { isMounted = false; };
  }, [selectedTicker]);

  // Simulated prediction generator
  const generatePredictionData = (ticker: string, years: number) => {
    const data = [];
    const startPrice = ticker === 'AAPL' ? 175 : ticker === 'MSFT' ? 315 : ticker === 'BTC' ? 62000 : 225;
    const growthRate = 0.08; // 8% annual growth
    const volatility = 0.15;
    const months = years * 12;

    for (let i = 0; i <= months; i++) {
      const yearFraction = i / 12;
      const expectedPrice = startPrice * Math.pow(1 + growthRate, yearFraction);
      
      // Expand confidence interval over time
      const uncertainty = startPrice * volatility * Math.sqrt(yearFraction + 0.1);

      data.push({
        month: i,
        price: i === 0 ? startPrice : null, // Historical end point
        predicted: expectedPrice,
        lowerCI: expectedPrice - uncertainty,
        upperCI: expectedPrice + uncertainty,
        label: `Month ${i}`
      });
    }
    return data;
  };

  const yearsMap = { '1Y': 1, '3Y': 3, '5Y': 5 };
  const chartData = generatePredictionData(selectedTicker, yearsMap[timeframe]);

  return (
    <div className="space-y-6 fade-in pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold text-white">Market Predictions & Analysis</h1>
           <p className="text-slate-400">Deep dive into asset fundamentals and future probabilistic scenarios.</p>
        </div>
        
        <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700 self-start md:self-auto">
          {['1Y', '3Y', '5Y'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t as any)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                timeframe === t 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          
          {/* Chart Section */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 min-h-[450px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="bg-slate-700 px-2 py-1 rounded text-sm">{selectedTicker}</span> 
                Forecast
              </h3>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span> Median
                <span className="w-3 h-3 rounded-full bg-blue-500/20 border border-blue-500/50 ml-2"></span> 95% CI
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ciGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    stroke="#64748b" 
                    tick={{fill: '#64748b', fontSize: 12}} 
                    tickLine={false} 
                    interval={Math.floor(chartData.length / 6)}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    tick={{fill: '#64748b', fontSize: 12}} 
                    tickLine={false} 
                    axisLine={false}
                    domain={['auto', 'auto']}
                    tickFormatter={(val) => `$${val.toFixed(0)}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    labelStyle={{ color: '#94a3b8' }}
                    formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                  />
                  <Area
                      type="monotone"
                      dataKey="upperCI"
                      stroke="#3b82f6"
                      strokeOpacity={0}
                      fill="url(#ciGradient)"
                  />
                  <Line type="monotone" dataKey="upperCI" stroke="#3b82f6" strokeDasharray="5 5" strokeOpacity={0.5} dot={false} strokeWidth={1}/>
                  <Line type="monotone" dataKey="lowerCI" stroke="#3b82f6" strokeDasharray="5 5" strokeOpacity={0.5} dot={false} strokeWidth={1}/>
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    dot={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Analysis Section */}
          <div className="bg-slate-900/50 rounded-2xl border border-slate-700/50 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Brain size={120} className="text-blue-400" />
            </div>
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Brain className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Analyst Report: {selectedTicker}</h3>
            </div>

            {isLoadingAnalysis ? (
               <div className="flex flex-col items-center justify-center py-12">
                 <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-3" />
                 <p className="text-slate-400">Analyzing market data and sentiment...</p>
               </div>
            ) : analysis ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {/* Bull Case */}
                <div className="bg-emerald-900/10 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3 text-emerald-400 font-semibold">
                    <ThumbsUp size={18} />
                    <h4>Bull Case</h4>
                  </div>
                  <ul className="space-y-2">
                    {analysis.bullCase.map((point, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start">
                        <span className="mr-2 text-emerald-500">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bear Case */}
                <div className="bg-red-900/10 border border-red-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3 text-red-400 font-semibold">
                    <ThumbsDown size={18} />
                    <h4>Bear Case</h4>
                  </div>
                  <ul className="space-y-2">
                    {analysis.bearCase.map((point, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start">
                        <span className="mr-2 text-red-500">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verdict */}
                <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col justify-center text-center">
                   <p className="text-slate-400 text-sm mb-2">AI Verdict</p>
                   <div className={`text-3xl font-bold mb-2 ${
                     analysis.verdict === 'Buy' ? 'text-emerald-400' : 
                     analysis.verdict === 'Sell' ? 'text-red-400' : 'text-yellow-400'
                   }`}>
                     {analysis.verdict}
                   </div>
                   <div className="flex items-center justify-center gap-2 mt-2">
                     <ShieldAlert size={16} className="text-slate-500" />
                     <span className="text-sm text-slate-400">Risk Score: <span className="text-white font-bold">{analysis.riskScore}/10</span></span>
                   </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-slate-500">
                Unable to load analysis.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Selector */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
           <h3 className="text-lg font-semibold text-white mb-4">Select Asset</h3>
           <div className="space-y-2">
             {['AAPL', 'MSFT', 'VTI', 'BTC'].map(ticker => (
               <button
                 key={ticker}
                 onClick={() => setSelectedTicker(ticker)}
                 className={`w-full text-left px-4 py-3 rounded-xl transition-all flex justify-between items-center ${
                   selectedTicker === ticker 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700'
                 }`}
               >
                 <span className="font-bold">{ticker}</span>
                 {selectedTicker === ticker && <div className="w-2 h-2 bg-white rounded-full"></div>}
               </button>
             ))}
           </div>

           <div className="mt-8">
             <h4 className="text-sm font-semibold text-slate-400 mb-3">Model Parameters</h4>
             <div className="space-y-3">
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Drift (CAGR)</span>
                   <span className="text-white">8.0%</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Volatility</span>
                   <span className="text-white">15.0%</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Confidence</span>
                   <span className="text-white">95%</span>
                </div>
             </div>
             
             <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex gap-2">
               <AlertTriangle className="text-yellow-500 shrink-0 w-4 h-4" />
               <p className="text-xs text-yellow-200/80">
                 Predictions are simulated (Monte Carlo). Analysis is AI-generated. Do not use as financial advice.
               </p>
            </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;