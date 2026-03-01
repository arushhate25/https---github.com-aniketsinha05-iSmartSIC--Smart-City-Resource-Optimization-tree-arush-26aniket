import { useEffect, useState } from "react";
import MetricCard from "../components/MetricCard";
import { fetchWater } from "../services/api";
import WaterComparisonChart from "../components/WaterComparisonChart";

const Dashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchWater().then(setData);
  }, []);

  if (!data) return <h2>Loading Water Data...</h2>;

  return (
    <div>
      <h2>💧 Water Resource Overview</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <MetricCard
          title="Predicted Total"
          value={data.predicted_total_mld}
          unit="MLD"
        />
        <MetricCard
          title="Efficiency Improvement"
          value={data.efficiency_improvement_percent}
          unit="%"
        />
      </div>

      {/* Only show chart if optimization values exist */}
      {data.static_allocation_mld && (
        <div style={{ marginTop: "40px" }}>
          <h3>Allocation Comparison</h3>
          <WaterComparisonChart
            staticVal={data.static_allocation_mld}
            smartVal={data.smart_allocation_mld}
            actualVal={data.actual_consumption_mld}
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;