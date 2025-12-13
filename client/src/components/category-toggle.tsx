import { type Category } from "@/lib/store";
import { cn } from "@/lib/utils";

interface CategoryToggleProps {
  selected: Category;
  onSelect: (category: Category) => void;
}

export function CategoryToggle({ selected, onSelect }: CategoryToggleProps) {
  return (
    <div className="grid grid-cols-2 p-1 bg-muted rounded-lg mb-4">
      <button
        onClick={() => onSelect("food")}
        className={cn(
          "py-3 text-sm font-bold uppercase tracking-wide rounded-md transition-all duration-200",
          selected === "food" 
            ? "bg-white text-foreground shadow-sm" 
            : "text-muted-foreground hover:text-foreground"
        )}
        data-testid="btn-category-food"
      >
        Food
      </button>
      <button
        onClick={() => onSelect("packaging")}
        className={cn(
          "py-3 text-sm font-bold uppercase tracking-wide rounded-md transition-all duration-200",
          selected === "packaging" 
            ? "bg-white text-foreground shadow-sm" 
            : "text-muted-foreground hover:text-foreground"
        )}
        data-testid="btn-category-packaging"
      >
        Packaging
      </button>
    </div>
  );
}
