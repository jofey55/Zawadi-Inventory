import { db } from "./db";
import { inventoryItems } from "@shared/schema";

const SEED_DATA = [
  // Produce
  { name: "Jalapeños", category: "food", subcategory: "Produce", quantity: 15, unit: "lbs", lowStockLevel: 5 },
  { name: "Cilantro", category: "food", subcategory: "Produce", quantity: 8, unit: "bunches", lowStockLevel: 3 },
  { name: "Lemon Juice", category: "food", subcategory: "Produce", quantity: 4, unit: "gal", lowStockLevel: 2 },
  { name: "Red Onions", category: "food", subcategory: "Produce", quantity: 20, unit: "lbs", lowStockLevel: 10 },
  { name: "Yellow Onions", category: "food", subcategory: "Produce", quantity: 30, unit: "lbs", lowStockLevel: 10 },
  { name: "Roma Tomatoes", category: "food", subcategory: "Produce", quantity: 25, unit: "lbs", lowStockLevel: 10 },
  { name: "Parsley", category: "food", subcategory: "Produce", quantity: 5, unit: "bunches", lowStockLevel: 2 },
  { name: "Watermelon", category: "food", subcategory: "Produce", quantity: 3, unit: "each", lowStockLevel: 2 },
  { name: "Cucumbers", category: "food", subcategory: "Produce", quantity: 12, unit: "each", lowStockLevel: 5 },
  { name: "Avocado 48 ct", category: "food", subcategory: "Produce", quantity: 1, unit: "case", lowStockLevel: 1 },
  { name: "Garlic", category: "food", subcategory: "Produce", quantity: 5, unit: "lbs", lowStockLevel: 2 },
  { name: "Pineapple", category: "food", subcategory: "Produce", quantity: 4, unit: "each", lowStockLevel: 2 },
  { name: "Cabbage", category: "food", subcategory: "Produce", quantity: 6, unit: "heads", lowStockLevel: 3 },
  { name: "Red Beets", category: "food", subcategory: "Produce", quantity: 10, unit: "lbs", lowStockLevel: 5 },
  { name: "Romaine Lettuce", category: "food", subcategory: "Produce", quantity: 12, unit: "heads", lowStockLevel: 6 },
  { name: "Pickled Jalapeños", category: "food", subcategory: "Produce", quantity: 2, unit: "gal", lowStockLevel: 1 },

  // Dried Goods
  { name: "Chickpeas", category: "food", subcategory: "Dried Goods", quantity: 4, unit: "cans", lowStockLevel: 2 },
  { name: "Coconut Milk", category: "food", subcategory: "Dried Goods", quantity: 6, unit: "cans", lowStockLevel: 3 },
  { name: "Mango chunks", category: "food", subcategory: "Dried Goods", quantity: 2, unit: "bags", lowStockLevel: 1 },
  { name: "Harissa Paste", category: "food", subcategory: "Dried Goods", quantity: 3, unit: "jars", lowStockLevel: 1 },
  { name: "Pepitas", category: "food", subcategory: "Dried Goods", quantity: 5, unit: "lbs", lowStockLevel: 2 },

  // Oils & Vinegars
  { name: "Sweet chili sauce", category: "food", subcategory: "Oils & Vinegars", quantity: 4, unit: "btl", lowStockLevel: 2 },
  { name: "White Vinegar", category: "food", subcategory: "Oils & Vinegars", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { name: "Red Wine Vinegar", category: "food", subcategory: "Oils & Vinegars", quantity: 2, unit: "gal", lowStockLevel: 1 },

  // Frozen
  { name: "Seasoned Fries", category: "food", subcategory: "Frozen", quantity: 4, unit: "bags", lowStockLevel: 2 },
  { name: "Plantains", category: "food", subcategory: "Frozen", quantity: 3, unit: "bags", lowStockLevel: 1 },

  // Proteins
  { name: "Chicken Thighs", category: "food", subcategory: "Proteins", quantity: 40, unit: "lbs", lowStockLevel: 15 },
  { name: "Flap Meat", category: "food", subcategory: "Proteins", quantity: 30, unit: "lbs", lowStockLevel: 10 },

  // Dairy
  { name: "Mayonnaise", category: "food", subcategory: "Dairy", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { name: "Ranch", category: "food", subcategory: "Dairy", quantity: 2, unit: "gal", lowStockLevel: 1 },
  { name: "Quesadilla cheese", category: "food", subcategory: "Dairy", quantity: 15, unit: "lbs", lowStockLevel: 5 },
  { name: "Feta cheese", category: "food", subcategory: "Dairy", quantity: 8, unit: "tubs", lowStockLevel: 3 },

  // Herbs & Spices
  { name: "Sumac", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { name: "Paprika", category: "food", subcategory: "Herbs & Spices", quantity: 3, unit: "lbs", lowStockLevel: 1 },
  { name: "Montreal Steak Seasoning", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { name: "Crushed Red Pepper", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },
  { name: "Black Pepper", category: "food", subcategory: "Herbs & Spices", quantity: 3, unit: "lbs", lowStockLevel: 1 },
  { name: "Arrowroot", category: "food", subcategory: "Herbs & Spices", quantity: 1, unit: "lbs", lowStockLevel: 1 },
  { name: "Nutritional Yeast", category: "food", subcategory: "Herbs & Spices", quantity: 2, unit: "lbs", lowStockLevel: 1 },

  // Packaging
  { name: "24 oz Bowl", category: "packaging", subcategory: "Bowls & Lids", quantity: 3, unit: "cases", lowStockLevel: 1 },
  { name: "24 oz Lid", category: "packaging", subcategory: "Bowls & Lids", quantity: 3, unit: "cases", lowStockLevel: 1 },
  { name: "32 oz Bowl", category: "packaging", subcategory: "Bowls & Lids", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { name: "32 oz Lid", category: "packaging", subcategory: "Bowls & Lids", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { name: "16 oz Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { name: "16 oz Cup Lid", category: "packaging", subcategory: "Cups & Lids", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { name: "4 oz Sauce Cup", category: "packaging", subcategory: "Sauce Cups", quantity: 5, unit: "sleeves", lowStockLevel: 2 },
  { name: "4 oz Sauce Lid", category: "packaging", subcategory: "Sauce Cups", quantity: 5, unit: "sleeves", lowStockLevel: 2 },
  { name: "2 oz Sauce Cup", category: "packaging", subcategory: "Sauce Cups", quantity: 4, unit: "sleeves", lowStockLevel: 2 },
  { name: "2 oz Sauce Lid", category: "packaging", subcategory: "Sauce Cups", quantity: 4, unit: "sleeves", lowStockLevel: 2 },
  { name: "Forks", category: "packaging", subcategory: "Utensils", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { name: "Spoons", category: "packaging", subcategory: "Utensils", quantity: 2, unit: "cases", lowStockLevel: 1 },
  { name: "Straws", category: "packaging", subcategory: "Utensils", quantity: 3, unit: "boxes", lowStockLevel: 1 },
  { name: "Dinner Napkins", category: "packaging", subcategory: "Napkins", quantity: 4, unit: "cases", lowStockLevel: 2 },
  { name: "Trash Bags", category: "packaging", subcategory: "Trash Bags", quantity: 6, unit: "rolls", lowStockLevel: 2 },
  { name: "16 oz Deli Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 2, unit: "sleeves", lowStockLevel: 1 },
  { name: "32 oz Deli Cup", category: "packaging", subcategory: "Cups & Lids", quantity: 2, unit: "sleeves", lowStockLevel: 1 },
  { name: "1/2 pan aluminum pan", category: "packaging", subcategory: "Aluminum Pans", quantity: 50, unit: "each", lowStockLevel: 20 },
  { name: "1/2 pan aluminum pan lid", category: "packaging", subcategory: "Aluminum Pans", quantity: 50, unit: "each", lowStockLevel: 20 },
  { name: "Full pan aluminum pan", category: "packaging", subcategory: "Aluminum Pans", quantity: 30, unit: "each", lowStockLevel: 10 },
  { name: "Full pan aluminum pan lid", category: "packaging", subcategory: "Aluminum Pans", quantity: 30, unit: "each", lowStockLevel: 10 },
];

async function seed() {
  console.log("🌱 Seeding database...");
  
  try {
    // Check if data already exists
    const existing = await db.select().from(inventoryItems);
    
    if (existing.length > 0) {
      console.log("⚠️  Database already has data. Skipping seed.");
      return;
    }

    // Insert seed data
    await db.insert(inventoryItems).values(SEED_DATA);
    
    console.log(`✅ Seeded ${SEED_DATA.length} inventory items`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("✨ Seed complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to seed:", error);
    process.exit(1);
  });
