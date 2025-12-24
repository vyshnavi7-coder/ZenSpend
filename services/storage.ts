
import { Transaction } from '../types';

const STORAGE_KEY = 'zenspend_transactions';

export const storageService = {
  getTransactions: (): Transaction[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveTransactions: (transactions: Transaction[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }
};
