import { Request, Response } from "express";
import * as playerService from "../services/playerService";

export function getPlayers(_req: Request, res: Response) {
  const players = playerService.getAllPlayers();
  res.json(players);
}

export function getPlayerById(req: Request, res: Response) {
  const { id } = req.params;
  const player = playerService.getPlayerById(id);
  if (!player) {
    res.status(404).json({ error: "Player not found" });
    return;
  }
  res.json(player);
}
