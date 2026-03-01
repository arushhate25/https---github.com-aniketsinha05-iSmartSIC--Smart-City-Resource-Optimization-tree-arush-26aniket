import { Request, Response } from "express";

export const getWaterPrediction = (req: Request, res: Response) => {
  res.json({
    resource: "water",
    day_index: 31,
    predicted_total_mld: 1350.28
  });
};

export const getWaterOptimization = (req: Request, res: Response) => {
  res.json({
    resource: "water",
    zone: "Nagar Road-Wadgaon Sheri",
    ward: "Viman Nagar",
    static_allocation_mld: 1347.3,
    smart_allocation_mld: 1350.28,
    actual_consumption_mld: 1351.82,
    efficiency_improvement_percent: 66.0
  });
};