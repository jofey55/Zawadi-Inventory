import { useState } from "react";
import { Category, CATEGORIES } from "@/lib/data";
import { useInventoryStore } from "@/lib/store";
import { InventoryItem } from "@/components/inventory-item";
import { CategoryToggle } from "@/components/category-toggle";
import { BarcodeScanner } from "@/components/barcode-scanner";
import { Search } from "lucide-react";

export default function InventoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("food");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  
  const { items, searchQuery, setSearchQuery } = useInventoryStore();

  const filteredItems = items.filter(item => {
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

  const currentSubcategories = CATEGORIES[selectedCategory];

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
              className="w-full h-10 pl-9 pr-4 rounded-md border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4">
        <CategoryToggle 
          selected={selectedCategory} 
          onSelect={(cat) => {
            setSelectedCategory(cat);
            setSelectedSubcategory(null); // Reset subcategory filter on switch
          }} 
        />

        {/* Subcategory Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedSubcategory(null)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
              selectedSubcategory === null
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-border hover:border-foreground/50"
            }`}
          >
            All
          </button>
          {currentSubcategories.map(sub => (
            <button
              key={sub}
              onClick={() => setSelectedSubcategory(sub === selectedSubcategory ? null : sub)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                selectedSubcategory === sub
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-border hover:border-foreground/50"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Inventory List */}
        <div className="space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <InventoryItem key={item.id} item={item} />
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No items found.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
