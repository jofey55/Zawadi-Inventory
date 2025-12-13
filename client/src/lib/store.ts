import { create } from 'zustand';
import { INVENTORY_DATA, InventoryItem } from './data';

interface InventoryState {
  items: InventoryItem[];
  searchQuery: string;
  updateQuantity: (id: string, newQuantity: number) => void;
  incrementQuantity: (id: string) => void;
  decrementQuantity: (id: string) => void;
  setSearchQuery: (query: string) => void;
  assignBarcode: (id: string, barcode: string) => void;
  findItemByBarcode: (barcode: string) => InventoryItem | undefined;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  items: INVENTORY_DATA,
  searchQuery: "",
  
  updateQuantity: (id, newQuantity) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, newQuantity) } : item
    )
  })),

  incrementQuantity: (id) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
  })),

  decrementQuantity: (id) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
    )
  })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  assignBarcode: (id, barcode) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, barcode } : item
    )
  })),
  
  findItemByBarcode: (barcode) => {
    const state = get();
    // 1. Try to find by explicit barcode match
    const found = state.items.find(item => item.barcode === barcode);
    if (found) return found;

    // 2. Fallback: For this mockup, if barcode matches an ID (simulated), return it
    // This allows the "Simulate Scan" to work without setting up barcodes first
    // But we prefer real barcode matches now that we have the feature
    return undefined; 
  }
}));
