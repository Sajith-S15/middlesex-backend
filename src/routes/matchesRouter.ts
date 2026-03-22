import { Router } from "express";
import * as matchesController from "../controllers/matchesController";

const router = Router();

router.get("/", matchesController.getMatches);
router.get("/:id", matchesController.getMatchById);

export default router;
