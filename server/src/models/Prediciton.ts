import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  zone: { type: String, required: true },
  timestamp: { type: String, required: true },
  energy: { type: Object, required: true },
  water: { type: Object, required: true },
  traffic: { type: Object, required: true },
  overall_efficiency_score: { type: Number, required: true }
});

export default mongoose.model("Prediction", predictionSchema);