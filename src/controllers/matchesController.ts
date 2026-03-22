import { Request, Response } from "express";
import * as matchService from "../services/matchService";

export function getMatches(_req: Request, res: Response) {
  const matches = matchService.getAllMatches();
  res.json(matches);
}

export function getMatchById(req: Request, res: Response) {
  const { id } = req.params;
  const match = matchService.getMatchById(id);
  if (!match) {
    res.status(404).json({ error: "Match not found" });
    return;
  }
  res.json(match);
}
