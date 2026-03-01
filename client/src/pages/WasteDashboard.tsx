import { useEffect, useState, useMemo } from "react";
import { fetchWaste } from "../services/api";

interface WasteRecord {
  timestamp: string;
  prediction: {
    zone: string;
    ward: string;
    predicted_waste_tpd: number;
  };
  allocation: {
    trucks_required: number;
    optimized_allocation_tpd: number;
    static_allocation_tpd: number;
  };
  efficiency_metrics: {
    efficiency_improvement_percent: number;
    optimized_wastage_tpd: number;
    static_wastage_tpd: number;
  };
  routing: {
    optimized_route: string[];
    total_distance_km: number;
  };
}

const WasteDashboard = () => {
  const [records, setRecords] = useState<WasteRecord[]>([]);
  const [selectedWard, setSelectedWard] = useState<string>("");
  const [selectedTimestamp, setSelectedTimestamp] = useState<string>("");

  useEffect(() => {
    fetchWaste().then((data) => {
      const outer = data?.results?.[0];
      if (outer?.results) setRecords(outer.results);
    });
  }, []);

  /* ---------------- UNIQUE WARDS ---------------- */

  const wards = useMemo(
    () => Array.from(new Set(records.map(r => r.prediction.ward))),
    [records]
  );

  const wardRecords = useMemo(
    () => records.filter(r => r.prediction.ward === selectedWard),
    [records, selectedWard]
  );

  useEffect(() => {
    if (wards.length && !selectedWard) setSelectedWard(wards[0]);
  }, [wards, selectedWard]);

  useEffect(() => {
    if (wardRecords.length) setSelectedTimestamp(wardRecords[0].timestamp);
  }, [wardRecords]);

  const selectedRecord = wardRecords.find(
    r => r.timestamp === selectedTimestamp
  );

  if (!selectedRecord) return <h2 style={{ padding: 40 }}>Loading Waste Data...</h2>;

  const validRoute =
    selectedRecord.routing.optimized_route.length > 0 &&
    selectedRecord.routing.optimized_route[0] !== "Invalid route";

  return (
    <div style={container}>
      <h1 style={heading}>🗑 Smart Waste Control Center</h1>

      {/* DROPDOWNS */}
      <div style={dropdownRow}>
        <select
          value={selectedWard}
          onChange={(e) => setSelectedWard(e.target.value)}
          style={dropdown}
        >
          {wards.map((ward) => (
            <option key={ward} value={ward}>
              {ward}
            </option>
          ))}
        </select>

        <select
          value={selectedTimestamp}
          onChange={(e) => setSelectedTimestamp(e.target.value)}
          style={dropdownLight}
        >
          {wardRecords.map((r) => (
            <option key={r.timestamp} value={r.timestamp}>
              {r.timestamp.slice(0, 10)}
            </option>
          ))}
        </select>
      </div>

      {/* KPI CARDS */}
      <div style={cardGrid}>
        <PrettyCard
          title="Predicted Waste"
          value={selectedRecord.prediction.predicted_waste_tpd + " TPD"}
          color="#1b5e20"
        />
        <PrettyCard
          title="Trucks Required"
          value={selectedRecord.allocation.trucks_required}
          color="#2e7d32"
        />
        <PrettyCard
          title="Optimized Allocation"
          value={selectedRecord.allocation.optimized_allocation_tpd + " TPD"}
          color="#388e3c"
        />
        <PrettyCard
          title="Efficiency Gain"
          value={
            selectedRecord.efficiency_metrics.efficiency_improvement_percent +
            "%"
          }
          color="#43a047"
        />
      </div>

      {/* ROUTE */}
      <div style={routeSection}>
        <h3 style={{ color: "#1b5e20" }}>🚛 Optimized Route</h3>
        {validRoute ? (
          <div style={routeCard}>
            {selectedRecord.routing.optimized_route.map((point, idx) => (
              <span key={idx}>
                {point}
                {idx !==
                  selectedRecord.routing.optimized_route.length - 1 && (
                  <span style={{ margin: "0 10px", color: "#4caf50" }}>
                    ➝
                  </span>
                )}
              </span>
            ))}
            <div style={{ marginTop: 10, fontWeight: 600 }}>
              Distance: {selectedRecord.routing.total_distance_km} km
            </div>
          </div>
        ) : (
          <div style={routeCard}>No optimized route available</div>
        )}
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const container = {
  padding: "50px",
  background: "#f1f8f4",
  minHeight: "100vh",
};

const heading = {
  color: "#1b5e20",
  marginBottom: "30px",
};

const dropdownRow = {
  display: "flex",
  gap: "20px",
  marginBottom: "35px",
};

const dropdown = {
  padding: "10px 14px",
  borderRadius: "8px",
  border: "2px solid #1b5e20",
  fontSize: "15px",
  background: "white",
};

const dropdownLight = {
  padding: "10px 14px",
  borderRadius: "8px",
  border: "2px solid #43a047",
  fontSize: "15px",
  background: "white",
};

const cardGrid = {
  display: "flex",
  gap: "25px",
  flexWrap: "wrap" as const,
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
      borderRadius: "16px",
      minWidth: "240px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      borderTop: `6px solid ${color}`,
      transition: "transform 0.2s ease",
    }}
  >
    <h4 style={{ color: "#555", marginBottom: 10 }}>{title}</h4>
    <p
      style={{
        fontSize: "28px",
        fontWeight: 700,
        color,
      }}
    >
      {value}
    </p>
  </div>
);

const routeSection = {
  marginTop: "50px",
};

const routeCard = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  marginTop: "15px",
};

export default WasteDashboard;