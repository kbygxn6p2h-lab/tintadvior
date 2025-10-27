import type { Express } from "express";
import { createServer, type Server } from "http";
import { questionnaireResponseSchema } from "@shared/schema";
import { calculateTintRecommendation } from "./lib/tintRecommendation";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/recommend", async (req, res) => {
    try {
      const validatedData = questionnaireResponseSchema.parse(req.body);
      const recommendation = calculateTintRecommendation(validatedData);
      res.json(recommendation);
    } catch (error) {
      console.error("Error generating recommendation:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
