import path from "path";
import fs from "fs";
import { Match } from "../types/match";

const dataPath = path.join(process.cwd(), "src", "data", "matches.mock.json");

function loadMatches(): Match[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

export function getAllMatches(): Match[] {
  return loadMatches();
}

export function getMatchById(id: string): Match | undefined {
  const matches = loadMatches();
  return matches.find((m) => m.id === id);
}
