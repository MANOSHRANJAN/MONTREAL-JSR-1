import React from 'react';
import { LayoutDashboard, PieChart, Brain, TrendingUp, Target, LogOut, Wallet } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: ViewState.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { id: ViewState.PORTFOLIO, label: 'Portfolio', icon: PieChart },
    { id: ViewState.ADVISOR, label: 'AI Advisor', icon: Brain },
    { id: ViewState.PREDICTIONS, label: 'Predictions', icon: TrendingUp },
    { id: ViewState.GOALS, label: 'Goals & Budget', icon: Target },
  ];

  return (
    <aside className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full transition-all duration-300">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
        <Wallet className="w-8 h-8 text-blue-500" />
        <span className="hidden lg:block ml-3 font-bold text-xl tracking-tight text-white">WealthVision</span>
      </div>

      <nav className="flex-1 py-6 space-y-2 px-2 lg:px-4">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center justify-center lg:justify-start p-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              <item.icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
              <span className="hidden lg:block ml-3 font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center justify-center lg:justify-start p-3 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-xl transition-all">
          <LogOut className="w-6 h-6" />
          <span className="hidden lg:block ml-3 font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;