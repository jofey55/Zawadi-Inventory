import type { Express } from "express";
import { z } from "zod";
import { db } from "./db";
import { inventoryItems } from "@shared/schema";

export default function registerRoutes(app: Express) {
  app.get("/api/inventory", async (_req, res) => {
    try {
      const items = await db!.select().from(inventoryItems);
      res.json(items);
    } catch (err) {
      console.error("Error fetching inventory:", err);
      res.status(500).json({ error: "Failed to fetch inventory" });
    }
  });
}

