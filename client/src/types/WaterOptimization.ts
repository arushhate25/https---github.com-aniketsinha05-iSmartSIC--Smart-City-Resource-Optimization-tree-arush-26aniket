export interface WaterOptimization {
  resource: string;
  zone: string;
  ward: string;
  static_allocation_mld: number;
  smart_allocation_mld: number;
  actual_consumption_mld: number;
  efficiency_improvement_percent: number;
}