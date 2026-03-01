import { Router } from "express";
import {
  getWaterPrediction,
  getWaterOptimization
} from "../controllers/waterController";

const router = Router();

router.get("/predict", getWaterPrediction);
router.get("/optimize", getWaterOptimization);

export default router;