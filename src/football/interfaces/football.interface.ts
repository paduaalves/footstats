export interface TeamInfo {
  id: number;
  name: string;
  logo: string;
}

export interface MatchStatus {
  long: string;
  short: string;
  elapsed: number | null;
}

export interface FixtureDto {
  id: number;
  date: string;
  status: MatchStatus;
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  goals: { home: number | null; away: number | null };
  round: string;
  venue: string;
}

export interface TeamStandingDto {
  rank: number;
  team: TeamInfo;
  points: number;
  goalsDiff: number;
  played: number;
  win: number;
  draw: number;
  lose: number;
  goalsFor: number;
  goalsAgainst: number;
  form: string;
}

export interface LeagueRoundDto {
  current: string;
  fixtures: FixtureDto[];
}

export interface AppState {
  live: FixtureDto[];
  standings: TeamStandingDto[];
  round: LeagueRoundDto;
}

export interface TeamStatsDto {
  shots_on_goal: number | null;
  shots_off_goal: number | null;
  total_shots: number | null;
  fouls: number | null;
  corner_kicks: number | null;
  offsides: number | null;
  ball_possession: number | null;
  yellow_cards: number | null;
  red_cards: number | null;
  goalkeeper_saves: number | null;
  total_passes: number | null;
  passes_accurate: number | null;
  passes_pct: number | null;
}

export interface FixtureStatisticsDto {
  home: TeamStatsDto;
  away: TeamStatsDto;
}
