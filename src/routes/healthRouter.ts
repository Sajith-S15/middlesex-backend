import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "Middlesex Cricket Analytics API running",
  });
});

export default router;
