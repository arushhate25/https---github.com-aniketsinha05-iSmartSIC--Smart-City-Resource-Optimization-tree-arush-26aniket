import { Router } from "express";
import { getCitySummary } from "../controllers/cityController";

const router = Router();

router.get("/city-summary", getCitySummary);

export default router;