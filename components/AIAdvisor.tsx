
import React, { useState } from 'react';
import { Transaction, AIInsight } from '../types';
import { Sparkles, BrainCircuit, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { getAIInsights } from '../services/gemini';

interface Props {
  transactions: Transaction[];
}

const AIAdvisor: React.FC<Props> = ({ transactions }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (transactions.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getAIInsights(transactions);
      setInsight(data);
    } catch (err) {
      setError("Unable to generate AI insights. Check your connection or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 mb-8 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/20 transition-all"></div>
      
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span className="text-indigo-100 font-semibold tracking-wide uppercase text-xs">AI Financial Advisor</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">Smart Insights for Your Wallet</h2>
            <p className="text-indigo-100 max-w-xl">
              Get personalized saving tips and spending analysis powered by Gemini AI.
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || transactions.length === 0}
            className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <BrainCircuit className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
            Analyze Spending
          </button>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-rose-400/20 border border-rose-400/30 rounded-2xl flex items-center gap-3 text-rose-100">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {insight && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <h4 className="text-indigo-200 font-semibold text-sm mb-3 uppercase tracking-wider">Summary Analysis</h4>
              <p className="text-lg font-medium leading-relaxed">{insight.summary}</p>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-indigo-200 font-semibold text-sm mb-4 uppercase tracking-wider">Actionable Saving Tips</h4>
                <ul className="space-y-3">
                  {insight.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 p-1 bg-emerald-400 rounded-full flex-shrink-0">
                        <ChevronRight className="w-3 h-3 text-indigo-900" />
                      </div>
                      <span className="text-indigo-50">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center text-center">
              <h4 className="text-indigo-200 font-semibold text-sm mb-4 uppercase tracking-wider">Health Score</h4>
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-white/10"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * insight.healthScore) / 100}
                    className="text-emerald-400 transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold">{insight.healthScore}</span>
                  <span className="text-[10px] text-indigo-200 font-bold uppercase">Points</span>
                </div>
              </div>
              <p className="mt-4 text-xs font-medium text-indigo-200 px-6 italic">
                {insight.healthScore > 80 ? 'Excellent financial management!' : 
                 insight.healthScore > 50 ? 'Steady progress. Keep it up!' : 
                 'Opportunity for improvement.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAdvisor;
