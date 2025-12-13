export type Category = "food" | "packaging";

export interface InventoryItem {
  id: string;
  name: string;
  category: Category;
  subcategory: string;
  quantity: number;
  unit: string;
  lowStockLevel: number;
  barcode?: string;
}

export const INVENTORY_DATA: InventoryItem[] = [
  // Produce
  { id: "1", name: "Jalapeños", category: "food", subcategory: "Produce", quantity: 15, unit: "lbs", lowStockLevel: 5 },
  { id: "2", name: "Cilantro", category: "food", subcategory: "Produce", quantity: 8, unit: "bunches", lowStockLevel: 3 },
  { id: "3", name: "Lemon Juice", category: "food", subcategory: "Produce", quantity: 4, unit: "gal", lowStockLevel: 2 },
  { id: "4", name: "Red Onions", category: "food", subcategory: "Produce", quantity: 20, unit: "lbs", lowStockLevel: 10 },
  { id: "5", name: "Yellow Onions", category: "food", subcategory: "Produce", quantity: 30, unit: "lbs", lowStockLevel: 10 },
  { id: "6", name: "Roma Tomatoes", category: "food", subcategory: "Produce", quantity: 25, unit: "lbs", lowStockLevel: 10 },
  { id: "7", name: "Parsley", category: "food", subcategory: "Produce", quantity: 5, unit: "bunches", lowStockLevel: 2 },
  { id: "8", name: "Watermelon", category: "food", subcategory: "Produce", quantity: 3, unit: "each", lowStockLevel: 2 },
  { id: "9", name: "Cucumbers", category: "food", subcategory: "Produce", quantity: 12, unit: "each", lowStockLevel: 5 },
  { id: "10", name: "Avocado 48 ct", category: "food", subcategory: "Produce", quantity: 1, unit: "case", lowStockLevel: 1 },
  { id: "11", name: "Garlic", category: "food", subcategory: "Produce", quantity: 5, unit: "lbs", lowStockLevel: 2 },
  { id: "12", name: "Pineapple", category: "food", subcategory: "Produce", quantity: 4, unit: "each", lowStockLevel: 2 },
  { id: "13", name: "Cabbage", category: "food", subcategory: "Produce", quantity: 6, unit: "heads", lowStockLevel: 3 },
  { id: "14", name: "Red Beets", category: "food", subcategory: "Produce", quantity: 10, unit: "lbs", lowStockLevel: 5 },
  { id: "15", name: "Romaine Lettuce", category: "food", subcategory: "Produce", quantity: 12, unit: "heads", lowStockLevel: 6 },
  { id: "16", name: "Pickled Jalapeños", category: "food", subcategory: "Produce", quantity: 2, unit: "gal", lowStockLevel: 1 },

  // Dried Goods
  { id: "17", name: "Chickpeas", category: "food", subcategory: "Dried Goods", quantity: 4, unit: "cans", lowStockLevel: 2 },
  { id: "18", name: "Coconut Milk", category: "food", subcategory: "Dried Goods", quantity: 6, unit: "cans", lowStockLevel: 3 },
  { id: "19", name: "Mango chunks", category: "food", subcategory: "Dried Goods", quantity: 2, unit: "bags", lowStockLevel: 1 },
  { id: "20", name: "Harissa Paste", category: "food", subcategory: "Dried Goods", quantity: 3, unit: "jars", lowStockLevel: 1 },
  { id: "21", name: "Pepitas", category: "food", subcategory: "Dried Goods", quantity: 5, unit: "lbs", lowStockLevel: 2 },

  // Oils & Vinegars
  { id: "22", name: "Sweet chili sauce", category: "food", subcategory: "Oils & Vinegars", quantity: 4, unit: "btl", lowStockLevel: 2 },
  { id: "23", name: "White Vinegar", category: "food", subcategory: "Oils & Vinegars", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { id: "24", name: "Red Wine Vinegar", category: "food", subcategory: "Oils & Vinegars", quantity: 2, unit: "gal", lowStockLevel: 1 },

  // Frozen
  { id: "25", name: "Seasoned Fries", category: "food", subcategory: "Frozen", quantity: 4, unit: "bags", lowStockLevel: 2 },
  { id: "26", name: "Plantains", category: "food", subcategory: "Frozen", quantity: 3, unit: "bags", lowStockLevel: 1 },

  // Proteins
  { id: "27", name: "Chicken Thighs", category: "food", subcategory: "Proteins", quantity: 40, unit: "lbs", lowStockLevel: 15 },
  { id: "28", name: "Flap Meat", category: "food", subcategory: "Proteins", quantity: 30, unit: "lbs", lowStockLevel: 10 },

  // Dairy
  { id: "29", name: "Mayonnaise", category: "food", subcategory: "Dairy", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { id: "30", name: "Ranch", category: "food", subcategory: "Dairy", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { id: "31", name: "Quesadilla cheese", category: "food", subcategory: "Dairy", quantity: 15, unit: "lbs", lowStockLevel: 5 },
  { id: "32", name: "Feta cheese", category: "food", subcategory: "Dairy", quantity: 8, unit: "tubs", lowStockLevel: 3 },

  // Herbs & Spices
  { id: "33", name: "Sumac", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { id: "34", name: "Paprika", category: "food", subcategory: "Herbs & Spices", quantity: 3, unit: "lbs", lowStockLevel: 1 },
  { id: "35", name: "Montreal Steak Seasoning", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { id: "36", name: "Crushed Red Pepper", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { id: "37", name: "Black Pepper", category: "food", subcategory: "Herbs & Spices", quantity: 3, unit: "lbs", lowStockLevel: 1 },
  { id: "38", name: "Arrowroot", category: "food", subcategory: "Herbs & Spices", quantity: 1, unit: "lbs", lowStockLevel: 1 },
  { id: "39", name: "Nutritional Yeast", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },

  // Packaging
  { id: "40", name: "24 oz Bowl", category: "packaging", subcategory: "Bowls & Lids", quantity: 3, unit: "cases", lowStockLevel: 1 },
  { id: "41", name: "24 oz Lid", category: "packaging", subcategory: "Bowls & Lids", quantity: 3, unit: "cases", lowStockLevel: 1 },
  { id: "42", name: "32 oz Bowl", category: "packaging", subcategory: "Bowls & Lids", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { id: "43", name: "32 oz Lid", category: "packaging", subcategory: "Bowls & Lids", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { id: "44", name: "16 oz Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { id: "45", name: "16 oz Cup Lid", category: "packaging", subcategory: "Cups & Lids", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { id: "46", name: "4 oz Sauce Cup", category: "packaging", subcategory: "Sauce Cups", quantity: 5, unit: "sleeves", lowStockLevel: 2 },
  { id: "47", name: "4 oz Sauce Lid", category: "packaging", subcategory: "Sauce Cups", quantity: 5, unit: "sleeves", lowStockLevel: 2 },
  { id: "48", name: "2 oz Sauce Cup", category: "packaging", subcategory: "Sauce Cups", quantity: 4, unit: "sleeves", lowStockLevel: 2 },
  { id: "49", name: "2 oz Sauce Lid", category: "packaging", subcategory: "Sauce Cups", quantity: 4, unit: "sleeves", lowStockLevel: 2 },
  { id: "50", name: "Forks", category: "packaging", subcategory: "Utensils", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { id: "51", name: "Spoons", category: "packaging", subcategory: "Utensils", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { id: "52", name: "Straws", category: "packaging", subcategory: "Utensils", quantity: 3, unit: "boxes", lowStockLevel: 1 },
  { id: "53", name: "Dinner Napkins", category: "packaging", subcategory: "Napkins", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { id: "54", name: "Trash Bags", category: "packaging", subcategory: "Trash Bags", quantity: 6, unit: "rolls", lowStockLevel: 2 },
  { id: "55", name: "16 oz Deli Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 2, unit: "sleeves", lowStockLevel: 1 },
  { id: "56", name: "32 oz Deli Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 2, unit: "sleeves", lowStockLevel: 1 },
  { id: "57", name: "1/2 pan aluminum pan", category: "packaging", subcategory: "Aluminum Pans", quantity: 50, unit: "each", lowStockLevel: 20 },
  { id: "58", name: "1/2 pan aluminum pan lid", category: "packaging", subcategory: "Aluminum Pans", quantity: 50, unit: "each", lowStockLevel: 20 },
  { id: "59", name: "Full pan aluminum pan", category: "packaging", subcategory: "Aluminum Pans", quantity: 30, unit: "each", lowStockLevel: 10 },
  { id: "60", name: "Full pan aluminum pan lid", category: "packaging", subcategory: "Aluminum Pans", quantity: 30, unit: "each", lowStockLevel: 10 },
];

export const CATEGORIES = {
  food: ["Produce", "Proteins", "Dairy", "Frozen", "Dried Goods", "Oils & Vinegars", "Herbs & Spices"],
  packaging: ["Bowls & Lids", "Cups & Lids", "Sauce Cups", "Utensils", "Napkins", "Trash Bags", "Aluminum Pans"]
};
