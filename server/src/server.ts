import express from "express";
import cors from "cors";

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

/* ---------------- STORAGE ---------------- */

// Store latest city data
let waterData: any = null;
let electricityData: any = null;

// Store full waste history
let wasteHistory: any[] = [];

/* ---------------- CITY WATER ---------------- */

app.post("/api/city/water", (req, res) => {
  waterData = req.body;
  console.log("Water Data Received");
  res.json({ message: "Water data stored successfully" });
});

app.get("/api/city/water", (req, res) => {
  if (!waterData) {
    return res.status(404).json({ message: "No water data yet" });
  }
  res.json(waterData);
});

/* ---------------- CITY ELECTRICITY ---------------- */

app.post("/api/city/electricity", (req, res) => {
  electricityData = req.body;
  console.log("Electricity Data Received");
  res.json({ message: "Electricity data stored successfully" });
});

app.get("/api/city/electricity", (req, res) => {
  if (!electricityData) {
    return res.status(404).json({ message: "No electricity data yet" });
  }
  res.json(electricityData);
});

/* ---------------- WASTE (HISTORY MODE) ---------------- */

app.post("/api/waste", (req, res) => {
  const newRecord = req.body;

  wasteHistory.push(newRecord);

  console.log("Waste Record Stored. Total:", wasteHistory.length);

  res.json({ message: "Waste data stored successfully" });
});

app.get("/api/waste", (req, res) => {
  if (wasteHistory.length === 0) {
    return res.status(404).json({ message: "No waste data yet" });
  }

  res.json({
    total_records: wasteHistory.length,
    results: wasteHistory
  });
});

/* ---------------- START SERVER ---------------- */

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});