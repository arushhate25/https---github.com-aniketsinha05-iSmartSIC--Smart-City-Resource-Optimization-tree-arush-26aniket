import { Request, Response } from "express";

export const getCitySummary = (req: Request, res: Response) => {
  res.json({
    zone: "Shivajinagar",
    timestamp: new Date().toISOString(),
    energy: {
      predicted_demand_mw: 520.4,
      peak_status: "High"
    },
    water: {
      predicted_consumption_mld: 130.2,
      shortage_risk: "Low"
    },
    traffic: {
      congestion_index: 78.5,
      level: "Moderate"
    },
    overall_efficiency_score: 84.7
  });
};