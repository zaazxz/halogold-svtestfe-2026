import { create } from "zustand";
import type { User, Transaction } from "@/shared/types";

interface AppState {
  user: User | null;
  goldBalance: number;
  transactions: Transaction[];
  goldPrice: number;

  login: (user: User) => void;
  logout: () => void;
  setInitialData: (balance: number, transactions: Transaction[], price?: number) => void;
  applyTransaction: (transaction: Transaction, newBalance: number) => void;
  setGoldPrice: (price: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  goldBalance: 0,
  transactions: [],
  goldPrice: 0,

  login: (user) =>
    set({ user }),

  logout: () =>
    set({ user: null, goldBalance: 0, transactions: [] }),

  setInitialData: (balance, transactions, price) =>
    set((state) => ({ 
      goldBalance: balance, 
      transactions,
      ...(price !== undefined && { goldPrice: price })
    })),

  applyTransaction: (transaction, newBalance) =>
    set((state) => ({
      goldBalance: newBalance,
      transactions: [transaction, ...state.transactions].slice(0, 5),
    })),

  setGoldPrice: (price) =>
    set({ goldPrice: price }),
}));
