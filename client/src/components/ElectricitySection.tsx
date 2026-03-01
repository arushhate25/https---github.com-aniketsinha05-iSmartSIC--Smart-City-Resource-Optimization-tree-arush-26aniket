import { useEffect, useState } from "react";
import { fetchElectricity } from "../services/api";
import MetricCard from "./MetricCard";

const ElectricitySection = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchElectricity().then(setData);
  }, []);

  if (!data) return <h3>Loading Electricity Data...</h3>;

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>⚡ Electricity Overview</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <MetricCard
          title="Predicted Demand"
          value={data.predicted_demand_mw}
          unit="MW"
        />
        <MetricCard
          title="Efficiency Improvement"
          value={data.efficiency_improvement_percent}
          unit="%"
        />
      </div>
    </div>
  );
};

export default ElectricitySection;