export interface WasteSummary {
  status: string;
  city: string;
  timestamp: string;
  prediction: {
    zone: string;
    ward: string;
    predicted_waste_tpd: number;
  };
  allocation: {
    truck_capacity_tpd: number;
    trucks_required: number;
    optimized_allocation_tpd: number;
    static_allocation_tpd: number;
  };
  efficiency_metrics: {
    static_wastage_tpd: number;
    optimized_wastage_tpd: number;
    efficiency_improvement_percent: number;
  };
  routing: {
    destination_ward: string;
    optimized_route: string[];
    total_distance_km: number;
  };
}