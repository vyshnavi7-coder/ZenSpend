
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, AIInsight } from "../types";

export const getAIInsights = async (transactions: Transaction[]): Promise<AIInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the following financial transactions and provide insights.
    Transactions: ${JSON.stringify(transactions.slice(-20))}
    
    Current Date: ${new Date().toLocaleDateString()}
    
    Provide a concise summary of spending patterns, a financial health score (0-100), and three actionable saving tips.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          healthScore: { type: Type.NUMBER },
          tips: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["summary", "healthScore", "tips"]
      }
    }
  });

  return JSON.parse(response.text);
};
