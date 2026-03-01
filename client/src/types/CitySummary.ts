export interface CitySummary {
  zone: string;
  timestamp: string;

  energy: {
    predicted_demand_mw: number;
    peak_status: string;
  };

  water: {
    predicted_consumption_mld: number;
    shortage_risk: string;
  };

  traffic: {
    congestion_index: number;
    level: string;
  };

  overall_efficiency_score: number;
}