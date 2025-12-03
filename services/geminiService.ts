import { GoogleGenAI, Chat, Type } from "@google/genai";
import { Holding, FinancialGoal, PortfolioSummary, StockAnalysisData } from "../types";

// Initialize the API client. 
// Ideally, we'd handle the missing key more gracefully in the UI, but per instructions, we assume valid env.
const apiKey = process.env.API_KEY || 'dummy_key_for_build_check'; 
const ai = new GoogleGenAI({ apiKey });

export const createAdvisorChat = (
  holdings: Holding[], 
  goals: FinancialGoal[], 
  summary: PortfolioSummary
): Chat => {
  const contextData = JSON.stringify({
    portfolioSummary: summary,
    holdings: holdings.map(h => ({ ticker: h.ticker, qty: h.quantity, val: h.quantity * h.currentPrice })),
    goals: goals,
    marketContext: "Assume we are in a slightly bullish market with high interest rates."
  });

  const systemInstruction = `
    You are WealthVision, an expert, tax-aware, and data-driven personal financial advisor.
    
    Your goal is to help the user grow their wealth, manage risk, and achieve their financial goals.
    
    Current User Context (JSON):
    ${contextData}

    Guidelines:
    1. Be concise, professional, yet encouraging.
    2. Always justify your recommendations with data or logical reasoning.
    3. If asked about specific stock predictions, provide a probabilistic outlook (e.g., "Median CAGR of 8-10%") rather than a guaranteed price.
    4. Mention tax implications where relevant (e.g., long-term vs short-term capital gains).
    5. Decompose complex advice into actionable steps (e.g., "1. Increase SIP by $500. 2. Rebalance equity allocation").
    6. If the user asks for a trade, confirm the logic but remind them you are an AI assistant.
  `;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      temperature: 0.7,
      maxOutputTokens: 1000,
    },
  });
};

export const generateMarketOutlook = async (): Promise<string> => {
    // A one-off generation for the dashboard summary
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: "Give a very brief, 2-sentence market sentiment summary for a tech-heavy portfolio today."
        });
        return response.text || "Market data unavailable.";
    } catch (e) {
        console.error("Failed to fetch outlook", e);
        return "Market outlook currently unavailable.";
    }
};

export const analyzeStock = async (ticker: string): Promise<StockAnalysisData | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze ${ticker} stock. Provide a brief bull case, bear case, a verdict (Buy/Hold/Sell), and a risk score (1-10).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ticker: { type: Type.STRING },
            bullCase: { type: Type.ARRAY, items: { type: Type.STRING } },
            bearCase: { type: Type.ARRAY, items: { type: Type.STRING } },
            verdict: { type: Type.STRING, enum: ['Buy', 'Hold', 'Sell'] },
            riskScore: { type: Type.NUMBER, description: "1 is Safe, 10 is Very Risky" }
          },
          required: ['ticker', 'bullCase', 'bearCase', 'verdict', 'riskScore']
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as StockAnalysisData;
  } catch (error) {
    console.error("Stock analysis failed", error);
    return null;
  }
};

export const generateTaxInsights = async (holdings: Holding[]): Promise<string[]> => {
  try {
    const holdingsStr = JSON.stringify(holdings.map(h => ({ 
      ticker: h.ticker, 
      gainLoss: (h.currentPrice - h.avgCost) * h.quantity,
      type: h.assetClass 
    })));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Given these portfolio holdings: ${holdingsStr}. 
      Identify specific tax optimization opportunities (e.g., tax-loss harvesting for negative positions, asset location). 
      Return a list of 3 concise, actionable tips.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    const text = response.text;
    if (!text) return ["No tax insights available at this time."];
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Tax insights failed", error);
    return ["Unable to generate tax insights right now."];
  }
};
