import { Request, Response } from "express";

export const getWasteSummary = (req: Request, res: Response) => {
  res.json({
    status: "success",
    city: "Pune",
    timestamp: "2026-03-01T18:00:00",
    prediction: {
      zone: "Nagar Road-Wadgaon Sheri",
      ward: "Viman Nagar",
      predicted_waste_tpd: 28.43
    },
    allocation: {
      truck_capacity_tpd: 5,
      trucks_required: 6,
      optimized_allocation_tpd: 30,
      static_allocation_tpd: 15
    },
    efficiency_metrics: {
      static_wastage_tpd: -13.43,
      optimized_wastage_tpd: 1.57,
      efficiency_improvement_percent: 14.2
    },
    routing: {
      destination_ward: "Wadgaon-Sheri-Kalyani nagar",
      optimized_route: [
        "Viman Nagar",
        "Kharadi-Chandan Nagar",
        "Wadgaon-Sheri-Kalyani nagar"
      ],
      total_distance_km: 7
    }
  });
};