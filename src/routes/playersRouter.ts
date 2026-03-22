import { Router } from "express";
import * as playersController from "../controllers/playersController";

const router = Router();

router.get("/", playersController.getPlayers);
router.get("/:id", playersController.getPlayerById);

export default router;
