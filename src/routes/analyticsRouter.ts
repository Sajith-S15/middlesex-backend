import { Router } from "express";
import * as analyticsController from "../controllers/analyticsController";

const router = Router();

router.get("/health", analyticsController.getAnalyticsHealth);
router.get("/sample", analyticsController.getAnalyticsSample);

export default router;
