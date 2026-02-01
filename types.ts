export type TransactionType = 'receita' | 'despesa';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
}

export interface FinancialTargets {
  daily: number;
  weekly: number;
  monthly: number;
}

export interface UserProfile {
  name: string;
  email: string;
  companyName: string;
  photo: string | null;
  notifications: boolean;
}

export interface SummaryStats {
  totalRevenue: number;
  totalExpense: number;
  netProfit: number;
}