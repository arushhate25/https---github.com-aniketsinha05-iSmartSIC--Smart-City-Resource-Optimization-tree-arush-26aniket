import { useEffect, useState } from "react";
import { fetchWater, fetchElectricity } from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface WaterData {
  predicted: {
    predicted_total_mld: number;
  };
  optimized: {
    source: string;
    current_supply_mld: number;
    optimized_supply_mld: number;
    water_saved_mld: number;
    efficiency_gain_percent: number;
  };
}

interface ElectricityData {
  predicted: {
    circle: string;
    year: number;
    predicted_consumption_lakh_units: number;
  };
  optimized: {
    current_usage: number;
    optimized_usage: number;
    estimated_savings: number;
    reduction_percent: number;
  };
}

const CityDashboard = () => {
  const [water, setWater] = useState<WaterData | null>(null);
  const [electricity, setElectricity] = useState<ElectricityData | null>(null);

  useEffect(() => {
    fetchWater().then(setWater);
    fetchElectricity().then(setElectricity);
  }, []);

  if (!water || !electricity)
    return <h2 style={{ padding: 40 }}>Loading City Data...</h2>;

  return (
    <div style={container}>
      <h1 style={{ marginBottom: 40 }}>🏙 Smart City Control Center</h1>

      {/* ================= WATER SECTION ================= */}
      <div style={section}>
        <h2 style={{ color: "#0d47a1" }}>💧 Water Intelligence</h2>

        {/* KPI CARDS */}
        <div style={cardGrid}>
          <PrettyCard
            title="Predicted Supply"
            value={water.predicted.predicted_total_mld + " MLD"}
            color="#0d47a1"
          />
          <PrettyCard
            title="Current Supply"
            value={water.optimized.current_supply_mld + " MLD"}
            color="#1565c0"
          />
          <PrettyCard
            title="Optimized Supply"
            value={water.optimized.optimized_supply_mld + " MLD"}
            color="#1e88e5"
          />
          <PrettyCard
            title="Water Saved"
            value={water.optimized.water_saved_mld + " MLD"}
            color="#42a5f5"
          />
          <PrettyCard
            title="Efficiency Gain"
            value={water.optimized.efficiency_gain_percent + "%"}
            color="#64b5f6"
          />
        </div>

        {/* CHARTS */}
        <div style={chartRow}>
          {/* BAR */}
          <div style={chartBox}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Current", value: water.optimized.current_supply_mld },
                  { name: "Optimized", value: water.optimized.optimized_supply_mld },
                  { name: "Saved", value: water.optimized.water_saved_mld },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#1e88e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE */}
          <div style={chartBox}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Optimized Supply", value: water.optimized.optimized_supply_mld },
                    { name: "Water Saved", value: water.optimized.water_saved_mld },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                >
                  <Cell fill="#0d47a1" />
                  <Cell fill="#42a5f5" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ================= ELECTRICITY SECTION ================= */}
      <div style={{ ...section, marginTop: 60 }}>
        <h2 style={{ color: "#ef6c00" }}>⚡ Electricity Monitoring</h2>

        {/* KPI CARDS */}
        <div style={cardGrid}>
          <PrettyCard
            title="Predicted Usage"
            value={electricity.predicted.predicted_consumption_lakh_units + " Lakh Units"}
            color="#ef6c00"
          />
          <PrettyCard
            title="Current Usage"
            value={electricity.optimized.current_usage + " Lakh Units"}
            color="#f4511e"
          />
          <PrettyCard
            title="Optimized Usage"
            value={electricity.optimized.optimized_usage + " Lakh Units"}
            color="#e64a19"
          />
          <PrettyCard
            title="Estimated Savings"
            value={electricity.optimized.estimated_savings + " Units"}
            color="#d84315"
          />
          <PrettyCard
            title="Reduction %"
            value={electricity.optimized.reduction_percent + "%"}
            color="#c62828"
          />
        </div>

        {/* CHARTS */}
        <div style={chartRow}>
          {/* BAR */}
          <div style={chartBox}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Current", value: electricity.optimized.current_usage },
                  { name: "Optimized", value: electricity.optimized.optimized_usage },
                  { name: "Savings", value: electricity.optimized.estimated_savings },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#ef6c00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE */}
          <div style={chartBox}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Optimized Usage", value: electricity.optimized.optimized_usage },
                    { name: "Savings", value: electricity.optimized.estimated_savings },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                >
                  <Cell fill="#ef6c00" />
                  <Cell fill="#c62828" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const container = {
  padding: "50px",
  background: "#f4f7fb",
  minHeight: "100vh",
};

const section = {
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
};

const cardGrid = {
  display: "flex",
  gap: "25px",
  flexWrap: "wrap" as const,
  marginTop: "25px",
};

const chartRow = {
  display: "flex",
  gap: "40px",
  marginTop: "40px",
  flexWrap: "wrap" as const,
};

const chartBox = {
  flex: 1,
  minWidth: "350px",
};

interface CardProps {
  title: string;
  value: string | number;
  color: string;
}

const PrettyCard = ({ title, value, color }: CardProps) => (
  <div
    style={{
      background: "white",
      padding: "25px",
      borderRadius: "14px",
      minWidth: "230px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      borderTop: `6px solid ${color}`,
    }}
  >
    <h4 style={{ color: "#555", marginBottom: 12 }}>{title}</h4>
    <p style={{ fontSize: "26px", fontWeight: 700, color }}>{value}</p>
  </div>
);

export default CityDashboard;