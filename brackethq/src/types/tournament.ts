export interface Tournament {
  id?: string;
  host_id: string;
  host_name: string;
  name: string;
  game: string;
  participant_count: number;
  is_team: boolean;
  players_per_team: number | null;
  status: "Klaar" | "actief";
}

export interface TournamentTeam {
  id?: string;
  tournament_id: string;
  name: string;
  seed: number;
}

export interface TournamentPlayer {
  id?: string;
  tournament_id: string;
  team_id: string | null;
  name: string;
}