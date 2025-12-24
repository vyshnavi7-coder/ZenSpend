
import React, { useState, useEffect } from 'react';
import { Transaction } from './types';
import { storageService } from './services/storage';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionTable from './components/TransactionTable';
import ExpenseCharts from './components/ExpenseCharts';
import AIAdvisor from './components/AIAdvisor';
import { Wallet, Settings, Bell, Search, LayoutDashboard, History, PieChart as PieChartIcon } from 'lucide-react';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history'>('dashboard');

  useEffect(() => {
    setTransactions(storageService.getTransactions());
  }, []);

  const handleAddTransaction = (data: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID()
    };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    storageService.saveTransactions(updated);
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    storageService.saveTransactions(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex-shrink-0 flex flex-col sticky top-0 h-auto md:h-screen z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-100">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">ZenSpend</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'history' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <History className="w-5 h-5" />
            Transactions
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50">
            <PieChartIcon className="w-5 h-5" />
            Analytics
          </button>
        </nav>

        <div className="p-4 border-t border-gray-50">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-500 font-medium">Keep track of your financial goals today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-white border border-gray-200 rounded-2xl px-4 py-2 w-64 shadow-sm">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input type="text" placeholder="Search data..." className="bg-transparent border-none outline-none text-sm w-full" />
            </div>
            <button className="p-2.5 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-500 hover:text-indigo-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
              JS
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' ? (
          <>
            <SummaryCards transactions={transactions} />
            
            <AIAdvisor transactions={transactions} />

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-8">
              <div className="xl:col-span-8">
                <ExpenseCharts transactions={transactions} />
                <TransactionTable transactions={transactions.slice(0, 5)} onDelete={handleDeleteTransaction} />
              </div>
              <div className="xl:col-span-4 h-full">
                <TransactionForm onAdd={handleAddTransaction} />
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Transaction History</h3>
                  <div className="flex gap-2">
                     <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200">Export CSV</button>
                  </div>
               </div>
               <TransactionTable transactions={transactions} onDelete={handleDeleteTransaction} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
