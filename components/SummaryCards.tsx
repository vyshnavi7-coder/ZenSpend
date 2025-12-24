
import React from 'react';
import { Transaction } from '../types';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface Props {
  transactions: Transaction[];
}

const SummaryCards: React.FC<Props> = ({ transactions }) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: <Wallet className="w-6 h-6 text-indigo-600" />,
      color: 'bg-indigo-50',
      textColor: 'text-indigo-700'
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      color: 'bg-emerald-50',
      textColor: 'text-emerald-700'
    },
    {
      title: 'Total Expense',
      amount: totalExpense,
      icon: <TrendingDown className="w-6 h-6 text-rose-600" />,
      color: 'bg-rose-50',
      textColor: 'text-rose-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, i) => (
        <div key={i} className={`${card.color} p-6 rounded-2xl border border-white/50 shadow-sm transition-all hover:shadow-md`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.title}</span>
            <div className="p-2 bg-white rounded-lg shadow-sm">
              {card.icon}
            </div>
          </div>
          <p className={`text-3xl font-bold ${card.textColor}`}>
            ${card.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
