import { create } from 'zustand';

export type Category = "food" | "packaging";

export interface InventoryItem {
  id: number;
  name: string;
  category: Category;
  subcategory: string;
  quantity: number;
  unit: string;
  lowStockLevel: number;
  barcode: string | null;
}

interface InventoryState {
  items: InventoryItem[];
  searchQuery: string;
  isLoading: boolean;
  
  fetchItems: () => Promise<void>;
  updateQuantity: (id: number, newQuantity: number) => Promise<void>;
  incrementQuantity: (id: number) => Promise<void>;
  decrementQuantity: (id: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  assignBarcode: (id: number, barcode: string) => Promise<void>;
  findItemByBarcode: (barcode: string) => InventoryItem | undefined;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  items: [],
  searchQuery: "",
  isLoading: false,
  
  fetchItems: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/inventory');
      if (!response.ok) throw new Error('Failed to fetch items');
      const items = await response.json();
      set({ items, isLoading: false });
    } catch (error) {
      console.error('Error fetching items:', error);
      set({ isLoading: false });
    }
  },

  updateQuantity: async (id, newQuantity) => {
    const quantity = Math.max(0, newQuantity);
    
    // Optimistic update
    set((state) => ({
      items: state.items.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    }));

    try {
      const response = await fetch(`/api/inventory/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      
      if (!response.ok) throw new Error('Failed to update quantity');
      
      const updated = await response.json();
      set((state) => ({
        items: state.items.map(item => item.id === id ? updated : item)
      }));
    } catch (error) {
      console.error('Error updating quantity:', error);
      // Revert on error
      get().fetchItems();
    }
  },

  incrementQuantity: async (id) => {
    const item = get().items.find(i => i.id === id);
    if (item) {
      await get().updateQuantity(id, item.quantity + 1);
    }
  },

  decrementQuantity: async (id) => {
    const item = get().items.find(i => i.id === id);
    if (item) {
      await get().updateQuantity(id, item.quantity - 1);
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  assignBarcode: async (id, barcode) => {
    // Optimistic update
    set((state) => ({
      items: state.items.map(item => 
        item.id === id ? { ...item, barcode } : item
      )
    }));

    try {
      const response = await fetch(`/api/inventory/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ barcode }),
      });
      
      if (!response.ok) throw new Error('Failed to assign barcode');
      
      const updated = await response.json();
      set((state) => ({
        items: state.items.map(item => item.id === id ? updated : item)
      }));
    } catch (error) {
      console.error('Error assigning barcode:', error);
      // Revert on error
      get().fetchItems();
    }
  },
  
  findItemByBarcode: (barcode) => {
    const state = get();
    return state.items.find(item => item.barcode === barcode);
  }
}));
