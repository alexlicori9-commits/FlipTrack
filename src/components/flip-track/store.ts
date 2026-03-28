import { create } from 'zustand';
import { Product, Sale, Expense, ProductStatus } from './types';
import { MOCK_PRODUCTS, MOCK_SALES, MOCK_EXPENSES } from './mock-data';

interface FlipTrackState {
  products: Product[];
  sales: Sale[];
  expenses: Expense[];
  activeTab: 'inventory' | 'sales' | 'expenses' | 'analytics' | 'settings';
  currency: string;
  
  // Actions
  setActiveTab: (tab: FlipTrackState['activeTab']) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  logSale: (sale: Sale) => void;
  addExpense: (expense: Expense) => void;
  setCurrency: (currency: string) => void;
}

export const useFlipTrackStore = create<FlipTrackState>((set) => ({
  products: MOCK_PRODUCTS,
  sales: MOCK_SALES,
  expenses: MOCK_EXPENSES,
  activeTab: 'inventory',
  currency: 'USD',

  setActiveTab: (tab) => set({ activeTab: tab }),
  
  addProduct: (product) => set((state) => ({ 
    products: [product, ...state.products] 
  })),
  
  updateProduct: (id, updatedProduct) => set((state) => ({
    products: state.products.map((p) => p.id === id ? { ...p, ...updatedProduct } : p)
  })),
  
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id)
  })),
  
  logSale: (sale) => set((state) => {
    // Also update product status to sold
    const updatedProducts = state.products.map((p) => 
      p.id === sale.productId ? { ...p, status: 'sold' as ProductStatus } : p
    );
    return {
      sales: [sale, ...state.sales],
      products: updatedProducts
    };
  }),
  
  addExpense: (expense) => set((state) => ({
    expenses: [expense, ...state.expenses]
  })),
  
  setCurrency: (currency) => set({ currency }),
}));
