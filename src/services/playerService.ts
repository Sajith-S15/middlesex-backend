import path from "path";
import fs from "fs";
import { Player } from "../types/player";

const dataPath = path.join(process.cwd(), "src", "data", "players.mock.json");

function loadPlayers(): Player[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

export function getAllPlayers(): Player[] {
  return loadPlayers();
}

export function getPlayerById(id: string): Player | undefined {
  const players = loadPlayers();
  return players.find((p) => p.id === id);
}
