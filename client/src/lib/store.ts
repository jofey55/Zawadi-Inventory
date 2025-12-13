import { create } from 'zustand';
import { INVENTORY_DATA, InventoryItem } from './data';

interface InventoryState {
  items: InventoryItem[];
  searchQuery: string;
  updateQuantity: (id: string, newQuantity: number) => void;
  incrementQuantity: (id: string) => void;
  decrementQuantity: (id: string) => void;
  setSearchQuery: (query: string) => void;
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
  
  findItemByBarcode: (barcode) => {
    // In a real app, this would match actual barcodes. 
    // For now, we'll just simulate finding an item if the barcode matches an ID or just for demo.
    const state = get();
    return state.items.find(item => item.id === barcode);
  }
}));
