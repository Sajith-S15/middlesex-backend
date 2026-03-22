import { Router } from "express";
import healthRouter from "./healthRouter";
import matchesRouter from "./matchesRouter";
import playersRouter from "./playersRouter";
import analyticsRouter from "./analyticsRouter";

const router = Router();

router.use("/health", healthRouter);
router.use("/matches", matchesRouter);
router.use("/players", playersRouter);
router.use("/analytics", analyticsRouter);

export default router;
