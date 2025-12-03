export enum AssetClass {
  EQUITY = 'Equity',
  DEBT = 'Debt',
  CRYPTO = 'Crypto',
  CASH = 'Cash',
  REAL_ESTATE = 'Real Estate'
}

export interface Holding {
  id: string;
  ticker: string;
  name: string;
  assetClass: AssetClass;
  quantity: number;
  avgCost: number;
  currentPrice: number;
  sector: string;
  change24h: number; // Percentage
}

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
  dayChange: number;
  dayChangePercent: number;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyContribution: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  PORTFOLIO = 'PORTFOLIO',
  ADVISOR = 'ADVISOR',
  PREDICTIONS = 'PREDICTIONS',
  GOALS = 'GOALS'
}

export interface StockAnalysisData {
  ticker: string;
  bullCase: string[];
  bearCase: string[];
  verdict: 'Buy' | 'Hold' | 'Sell';
  riskScore: number; // 1-10
}