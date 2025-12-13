import { useState, useEffect } from "react";
import { useInventoryStore, type Category } from "@/lib/store";
import { InventoryItem } from "@/components/inventory-item";
import { CategoryToggle } from "@/components/category-toggle";
import { BarcodeScanner } from "@/components/barcode-scanner";
import { Search, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = {
  food: ["Produce", "Proteins", "Dairy", "Frozen", "Dried Goods", "Oils & Vinegars", "Herbs & Spices"],
  packaging: ["Bowls & Lids", "Cups & Lids", "Sauce Cups", "Utensils", "Napkins", "Trash Bags", "Aluminum Pans"]
};

export default function InventoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("food");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [showOnlyLowStock, setShowOnlyLowStock] = useState(false);
  
  const { items, searchQuery, setSearchQuery, fetchItems, isLoading } = useInventoryStore();

  // Fetch items on mount
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const lowStockCount = items.filter(i => i.quantity <= i.lowStockLevel).length;

  const filteredItems = items.filter(item => {
    // 0. Filter by Low Stock Alert
    if (showOnlyLowStock && item.quantity > item.lowStockLevel) return false;

    // 1. Filter by Main Category
    if (item.category !== selectedCategory) return false;

    // 2. Filter by Subcategory (if selected)
    if (selectedSubcategory && item.subcategory !== selectedSubcategory) return false;

    // 3. Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) || 
        item.subcategory.toLowerCase().includes(q)
      );
    }

    return true;
  });

  // Group items by subcategory for display
  const itemsBySubcategory = filteredItems.reduce((acc, item) => {
    if (!acc[item.subcategory]) acc[item.subcategory] = [];
    acc[item.subcategory].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  // Determine subcategory order (based on defined order or just alphabetical)
  const currentSubcategories = CATEGORIES[selectedCategory];
  const sortedSubcategories = currentSubcategories.filter(sub => itemsBySubcategory[sub]);

  if (isLoading && items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold tracking-tight">Zawadi Inventory</h1>
            <BarcodeScanner />
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-md border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              data-testid="input-search"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                data-testid="btn-clear-search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4">
        
        {/* Low Stock Alert Banner */}
        {lowStockCount > 0 && (
          <button
            onClick={() => setShowOnlyLowStock(!showOnlyLowStock)}
            className={cn(
              "w-full mb-4 p-3 rounded-lg flex items-center justify-between transition-colors border",
              showOnlyLowStock 
                ? "bg-destructive text-destructive-foreground border-destructive"
                : "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/15"
            )}
            data-testid="btn-low-stock-alert"
          >
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="w-5 h-5" />
              <span>{lowStockCount} Items Low Stock</span>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider bg-black/10 px-2 py-1 rounded">
              {showOnlyLowStock ? "Show All" : "Review"}
            </span>
          </button>
        )}

        <CategoryToggle 
          selected={selectedCategory} 
          onSelect={(cat) => {
            setSelectedCategory(cat);
            setSelectedSubcategory(null); // Reset subcategory filter on switch
          }} 
        />

        {/* Subcategory Chips */}
        {!showOnlyLowStock && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedSubcategory(null)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-full border transition-colors",
                selectedSubcategory === null
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-border hover:border-foreground/50"
              )}
              data-testid="btn-subcategory-all"
            >
              All
            </button>
            {currentSubcategories.map(sub => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub === selectedSubcategory ? null : sub)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-full border transition-colors",
                  selectedSubcategory === sub
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-muted-foreground border-border hover:border-foreground/50"
                )}
                data-testid={`btn-subcategory-${sub.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Inventory List Grouped by Subcategory */}
        <div className="space-y-6">
          {filteredItems.length > 0 ? (
            sortedSubcategories.map(sub => (
              <div key={sub} className="space-y-1">
                <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-widest pl-1 mb-2">
                  {sub}
                </h2>
                <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                  {itemsBySubcategory[sub].map(item => (
                    <InventoryItem key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No items found.</p>
              {showOnlyLowStock && (
                <button 
                  onClick={() => setShowOnlyLowStock(false)}
                  className="mt-2 text-primary underline"
                >
                  Show all items
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
