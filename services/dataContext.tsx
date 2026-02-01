import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Transaction, FinancialTargets, TransactionType, UserProfile } from '../types';

interface DataContextType {
  transactions: Transaction[];
  targets: FinancialTargets;
  userProfile: UserProfile;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTargets: (t: FinancialTargets) => void;
  updateUserProfile: (p: UserProfile) => void;
  playNotification: () => void;
  getSummary: () => {
    revenue: number;
    expense: number;
    profit: number;
    dailyProfit: number;
    weeklyProfit: number;
    monthlyProfit: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2023-10-24', description: 'Venda de Software', amount: 1500, type: 'receita', category: 'Vendas' },
  { id: '2', date: '2023-10-24', description: 'Servidor AWS', amount: 200, type: 'despesa', category: 'Infraestrutura' },
  { id: '3', date: '2023-10-23', description: 'Consultoria', amount: 3000, type: 'receita', category: 'Serviços' },
  { id: '4', date: '2023-10-22', description: 'Marketing Digital', amount: 500, type: 'despesa', category: 'Marketing' },
  { id: '5', date: '2023-10-21', description: 'Assinatura SaaS', amount: 1200, type: 'receita', category: 'Vendas' },
  { id: '6', date: '2023-10-20', description: 'Aluguel Escritório', amount: 1000, type: 'despesa', category: 'Operacional' },
];

const INITIAL_TARGETS: FinancialTargets = {
  daily: 500,
  weekly: 3000,
  monthly: 12000,
};

const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Admin',
  email: 'usuario@empresa.com.br',
  companyName: '',
  photo: null,
  notifications: true,
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [targets, setTargets] = useState<FinancialTargets>(INITIAL_TARGETS);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);

  const playNotification = (type: 'success' | 'alert' = 'success') => {
    if (!userProfile.notifications) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      
      if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.1); // C6
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(220, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {
      console.error("Audio play failed", e);
    }
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions(prev => [newTx, ...prev]);
    playNotification(transaction.type === 'receita' ? 'success' : 'alert');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTargets = (newTargets: FinancialTargets) => {
    setTargets(newTargets);
  };

  const updateUserProfile = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const getSummary = () => {
    const revenue = transactions
      .filter(t => t.type === 'receita')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const expense = transactions
      .filter(t => t.type === 'despesa')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const profit = revenue - expense;

    const dailyProfit = profit / 30; 
    const weeklyProfit = profit / 4;
    const monthlyProfit = profit;

    return {
      revenue,
      expense,
      profit,
      dailyProfit,
      weeklyProfit,
      monthlyProfit
    };
  };

  return (
    <DataContext.Provider value={{ 
      transactions, 
      targets, 
      userProfile, 
      addTransaction, 
      deleteTransaction, 
      updateTargets, 
      updateUserProfile,
      playNotification, 
      getSummary 
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};