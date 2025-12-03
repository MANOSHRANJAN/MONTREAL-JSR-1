import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Portfolio from './components/Portfolio';
import Advisor from './components/Advisor';
import Predictions from './components/Predictions';
import Goals from './components/Goals';
import { ViewState, Holding, PortfolioSummary, FinancialGoal } from './types';
import { MOCK_HOLDINGS, MOCK_GOALS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // State for data (simulating fetching)
  const [holdings, setHoldings] = useState<Holding[]>(MOCK_HOLDINGS);
  const [goals, setGoals] = useState<FinancialGoal[]>(MOCK_GOALS);
  const [summary, setSummary] = useState<PortfolioSummary>({
    totalValue: 0,
    totalCost: 0,
    unrealizedPL: 0,
    unrealizedPLPercent: 0,
    dayChange: 0,
    dayChangePercent: 0
  });

  // Effect to calculate summary on load
  useEffect(() => {
    const totalValue = holdings.reduce((sum, h) => sum + (h.quantity * h.currentPrice), 0);
    const totalCost = holdings.reduce((sum, h) => sum + (h.quantity * h.avgCost), 0);
    const unrealizedPL = totalValue - totalCost;
    const unrealizedPLPercent = (unrealizedPL / totalCost) * 100;
    
    // Simulating a random day change for the demo
    const dayChangePercent = 1.24; 
    const dayChange = totalValue * (dayChangePercent / 100);

    setSummary({
      totalValue,
      totalCost,
      unrealizedPL,
      unrealizedPLPercent,
      dayChange,
      dayChangePercent
    });
  }, [holdings]);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard summary={summary} />;
      case ViewState.PORTFOLIO:
        return <Portfolio holdings={holdings} />;
      case ViewState.ADVISOR:
        return <Advisor holdings={holdings} goals={goals} summary={summary} />;
      case ViewState.PREDICTIONS:
        return <Predictions />;
      case ViewState.GOALS:
        return <Goals goals={goals} />;
      default:
        return <Dashboard summary={summary} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 overflow-y-auto relative">
        {/* Top gradient blur for aesthetic */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 py-8 lg:px-8 max-w-7xl">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;