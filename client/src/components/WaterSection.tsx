import { useEffect, useState } from "react";
import { fetchWater } from "../services/api";

const WaterSection = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchWater().then(setData);
  }, []);

  if (!data) return <h2>Loading Water...</h2>;

  return (
    <div>
      <h2>💧 Water</h2>

      <p>Zone: {data.zone}</p>
      <p>Ward: {data.ward}</p>
      <p>Predicted: {data.predicted_total_mld}</p>
      <p>Static: {data.static_allocation_mld}</p>
      <p>Smart: {data.smart_allocation_mld}</p>
      <p>Actual: {data.actual_consumption_mld}</p>
      <p>Efficiency: {data.efficiency_improvement_percent}%</p>
    </div>
  );
};

export default WaterSection;