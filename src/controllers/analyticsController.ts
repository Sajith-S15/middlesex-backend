import { Request, Response } from "express";
import * as analyticsService from "../services/analyticsService";

export function getAnalyticsHealth(_req: Request, res: Response) {
  const result = analyticsService.getAnalyticsHealth();
  res.json(result);
}

export function getAnalyticsSample(_req: Request, res: Response) {
  const result = analyticsService.getAnalyticsSample();
  res.json(result);
}
