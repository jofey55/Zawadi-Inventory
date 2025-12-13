import { Minus, Plus, Pencil, AlertTriangle } from "lucide-react";
import { InventoryItem as ItemType } from "@/lib/data";
import { useInventoryStore } from "@/lib/store";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface InventoryItemProps {
  item: ItemType;
}

export function InventoryItem({ item }: InventoryItemProps) {
  const { incrementQuantity, decrementQuantity, updateQuantity } = useInventoryStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.quantity.toString());
  const inputRef = useRef<HTMLInputElement>(null);

  const isLowStock = item.quantity <= (item.lowStockLevel || 0);

  useEffect(() => {
    setEditValue(item.quantity.toString());
  }, [item.quantity]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    const val = parseInt(editValue);
    if (!isNaN(val)) {
      updateQuantity(item.id, val);
    } else {
      setEditValue(item.quantity.toString());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleBlur();
    }
  };

  return (
    <div 
      className={cn(
        "flex items-center justify-between p-4 border-b border-border bg-card transition-colors",
        isLowStock && "bg-destructive/5 border-l-4 border-l-destructive"
      )}
      data-testid={`item-${item.id}`}
    >
      <div className="flex-1 pr-4">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-lg leading-tight text-foreground">{item.name}</h3>
          {isLowStock && (
            <AlertTriangle className="w-4 h-4 text-destructive animate-pulse" />
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-muted-foreground uppercase tracking-wider font-medium text-[10px] bg-muted px-1.5 py-0.5 rounded">
            {item.subcategory}
          </span>
          <span className="text-xs text-muted-foreground">
            {item.unit}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => decrementQuantity(item.id)}
          className="h-12 w-12 flex items-center justify-center rounded-l-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/60 transition-colors touch-manipulation"
          aria-label="Decrease quantity"
          data-testid={`btn-dec-${item.id}`}
        >
          <Minus className="w-6 h-6" />
        </button>
        
        <div className="h-12 min-w-[3.5rem] bg-background border-y border-border flex items-center justify-center relative">
          {isEditing ? (
            <input
              ref={inputRef}
              type="number"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full text-center font-mono text-xl font-bold bg-transparent outline-none p-0"
            />
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="w-full h-full flex items-center justify-center font-mono text-xl font-bold"
              data-testid={`display-qty-${item.id}`}
            >
              {item.quantity}
            </button>
          )}
        </div>

        <button
          onClick={() => incrementQuantity(item.id)}
          className="h-12 w-12 flex items-center justify-center rounded-r-lg bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80 transition-colors touch-manipulation shadow-sm"
          aria-label="Increase quantity"
          data-testid={`btn-inc-${item.id}`}
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
