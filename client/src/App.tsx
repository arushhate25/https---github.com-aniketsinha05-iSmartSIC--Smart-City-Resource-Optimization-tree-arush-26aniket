import { useState } from "react";
import CityDashboard from "./pages/CityDashboard";
import WasteDashboard from "./pages/WasteDashboard";

function App() {
  const [activeTab, setActiveTab] = useState<"city" | "waste">("city");

  return (
    <div>
      {/* Tabs */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("city")}>🏙 City</button>
        <button onClick={() => setActiveTab("waste")}>🗑 Waste</button>
      </div>

      {/* Content */}
      {activeTab === "city" && <CityDashboard />}
      {activeTab === "waste" && <WasteDashboard />}
    </div>
  );
}

export default App;