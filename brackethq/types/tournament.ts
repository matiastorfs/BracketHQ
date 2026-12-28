export interface Tournament {
  id?: string;
  name: string;
  game: string;
  participant_count: number;
  is_team: boolean;
  players_per_team: number | null;
  status: "Klaar" | "actief";
}