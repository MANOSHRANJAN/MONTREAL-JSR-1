import { AssetClass, Holding, FinancialGoal } from './types';

export const MOCK_HOLDINGS: Holding[] = [
  {
    id: '1',
    ticker: 'AAPL',
    name: 'Apple Inc.',
    assetClass: AssetClass.EQUITY,
    quantity: 50,
    avgCost: 150.00,
    currentPrice: 175.45,
    sector: 'Technology',
    change24h: 1.25
  },
  {
    id: '2',
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    assetClass: AssetClass.EQUITY,
    quantity: 30,
    avgCost: 280.00,
    currentPrice: 315.20,
    sector: 'Technology',
    change24h: 0.85
  },
  {
    id: '3',
    ticker: 'VTI',
    name: 'Vanguard Total Stock Market',
    assetClass: AssetClass.EQUITY,
    quantity: 100,
    avgCost: 210.00,
    currentPrice: 225.10,
    sector: 'ETF',
    change24h: -0.45
  },
  {
    id: '4',
    ticker: 'BTC',
    name: 'Bitcoin',
    assetClass: AssetClass.CRYPTO,
    quantity: 0.5,
    avgCost: 45000.00,
    currentPrice: 62000.00,
    sector: 'Crypto',
    change24h: 3.50
  },
  {
    id: '5',
    ticker: 'BND',
    name: 'Vanguard Total Bond Market',
    assetClass: AssetClass.DEBT,
    quantity: 200,
    avgCost: 75.00,
    currentPrice: 72.50,
    sector: 'Fixed Income',
    change24h: 0.10
  }
];

export const MOCK_GOALS: FinancialGoal[] = [
  {
    id: 'g1',
    name: 'Retirement Fund',
    targetAmount: 2000000,
    currentAmount: 450000,
    deadline: '2045-01-01',
    monthlyContribution: 2500
  },
  {
    id: 'g2',
    name: 'House Down Payment',
    targetAmount: 150000,
    currentAmount: 85000,
    deadline: '2026-06-01',
    monthlyContribution: 4000
  },
  {
    id: 'g3',
    name: 'Emergency Fund',
    targetAmount: 30000,
    currentAmount: 30000,
    deadline: '2024-01-01',
    monthlyContribution: 0
  }
];

// Simple color palette for charts
export const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];