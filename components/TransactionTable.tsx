
import React from 'react';
import { Transaction } from '../types';
import { Trash2, ShoppingBag, Coffee, Home, Zap, Heart, BookOpen, User, Wallet, MoreHorizontal } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const CategoryIcon = ({ category }: { category: string }) => {
  const iconProps = { className: "w-4 h-4" };
  switch (category.toLowerCase()) {
    case 'food': return <Coffee {...iconProps} />;
    case 'rent': return <Home {...iconProps} />;
    case 'utilities': return <Zap {...iconProps} />;
    case 'health': return <Heart {...iconProps} />;
    case 'education': return <BookOpen {...iconProps} />;
    case 'shopping': return <ShoppingBag {...iconProps} />;
    case 'salary': return <Wallet {...iconProps} />;
    default: return <MoreHorizontal {...iconProps} />;
  }
};

const TransactionTable: React.FC<Props> = ({ transactions, onDelete }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <span className="text-xs text-gray-400 font-medium">{transactions.length} total</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">Transaction</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sortedTransactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">
                  No transactions yet. Start tracking!
                </td>
              </tr>
            ) : (
              sortedTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{t.description || 'No description'}</div>
                    <div className="text-xs text-gray-400 capitalize">{t.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      <CategoryIcon category={t.category} />
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(t.date).toLocaleDateString()}
                  </td>
                  <td className={`px-6 py-4 text-right font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onDelete(t.id)}
                      className="text-gray-300 hover:text-rose-600 transition-colors p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
