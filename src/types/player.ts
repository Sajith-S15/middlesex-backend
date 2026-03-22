export interface Player {
  id: string;
  name: string;
  team?: string;
  role?: string;
  battingStats?: {
    runs: number;
    matches: number;
    average?: number;
  };
  bowlingStats?: {
    wickets: number;
    matches: number;
    average?: number;
  };
}
