import { Router } from "express";
import { getWasteSummary } from "../controllers/wasteController";

const router = Router();

router.get("/summary", getWasteSummary);

export default router;