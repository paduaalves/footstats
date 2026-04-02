import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { MockService } from '../mock/mock.service';
import {
  FixtureDto,
  TeamStandingDto,
  LeagueRoundDto,
  AppState,
  FixtureStatisticsDto,
  TeamStatsDto,
} from './interfaces/football.interface';

@Injectable()
export class FootballService implements OnModuleInit {
  private readonly logger = new Logger(FootballService.name);
  private readonly leagueId = 71;
  private readonly season: number;
  private readonly http: AxiosInstance;
  readonly useMock: boolean;

  private liveFixtures: FixtureDto[] = [];
  private standings: TeamStandingDto[] = [];
  private currentRound: LeagueRoundDto = { current: '', fixtures: [] };
  hasLiveGames = false;

  constructor(
    private readonly config: ConfigService,
    private readonly mockService: MockService,
  ) {
    const apiKey = this.config.get<string>('API_FOOTBALL_KEY', '');
    this.useMock = !apiKey;
    this.season = new Date().getFullYear();

    if (this.useMock) {
      this.logger.warn('API_FOOTBALL_KEY não configurada — usando dados de demonstração');
    } else {
      this.logger.log(`API configurada para temporada ${this.season}`);
    }

    this.http = axios.create({
      baseURL: 'https://v3.football.api-sports.io',
      headers: {
        'x-apisports-key': apiKey,
      },
      timeout: 10000,
    });
  }

  async onModuleInit() {
    await this.refreshAll();
  }

  async refreshLive(): Promise<FixtureDto[]> {
    if (this.useMock) {
      this.liveFixtures = this.mockService.getMockLiveFixtures();
      this.hasLiveGames = this.mockService.getMockHasLiveGames();
      return this.liveFixtures;
    }

    try {
      const { data } = await this.http.get('/fixtures', {
        params: { live: 'all', league: this.leagueId },
      });
      this.liveFixtures = (data.response ?? []).map(this.mapFixture);
      this.hasLiveGames = this.liveFixtures.length > 0;
    } catch (err) {
      this.logger.error('Erro ao buscar partidas ao vivo', err.message);
    }

    return this.liveFixtures;
  }

  async refreshStandings(): Promise<TeamStandingDto[]> {
    if (this.useMock) {
      this.standings = this.mockService.getMockStandings();
      return this.standings;
    }

    try {
      const { data } = await this.http.get('/standings', {
        params: { league: this.leagueId, season: this.season },
      });
      const raw: any[] = data.response[0]?.league?.standings?.[0] ?? [];
      this.standings = raw.map(this.mapStanding);

      if (this.standings.length === 0 && this.season > 2024) {
        this.logger.warn(`Temporada ${this.season} sem dados, tentando ${this.season - 1}`);
        const { data: prev } = await this.http.get('/standings', {
          params: { league: this.leagueId, season: this.season - 1 },
        });
        const prevRaw: any[] = prev.response[0]?.league?.standings?.[0] ?? [];
        this.standings = prevRaw.map(this.mapStanding);
      }
    } catch (err) {
      this.logger.error('Erro ao buscar classificação', err.message);
    }

    return this.standings;
  }

  async refreshCurrentRound(): Promise<LeagueRoundDto> {
    if (this.useMock) {
      this.currentRound = this.mockService.getMockCurrentRound();
      return this.currentRound;
    }

    try {
      const { data: roundData } = await this.http.get('/fixtures/rounds', {
        params: { league: this.leagueId, season: this.season, current: true },
      });
      const roundName: string = roundData.response?.[0];
      if (!roundName) return this.currentRound;

      const { data: fixturesData } = await this.http.get('/fixtures', {
        params: { league: this.leagueId, season: this.season, round: roundName },
      });

      this.currentRound = {
        current: roundName,
        fixtures: (fixturesData.response ?? []).map(this.mapFixture),
      };
    } catch (err) {
      this.logger.error('Erro ao buscar rodada atual', err.message);
    }

    return this.currentRound;
  }

  async getLeagueState(leagueId: number): Promise<AppState> {
    if (leagueId === this.leagueId) {
      return this.getCachedState();
    }

    if (this.useMock) {
      return {
        live: this.mockService.getMockLiveFixtures(leagueId),
        standings: this.mockService.getMockStandings(leagueId),
        round: this.mockService.getMockCurrentRound(leagueId),
      };
    }

    try {
      const [liveRes, standingsRes, roundData] = await Promise.all([
        this.http.get('/fixtures', { params: { live: 'all', league: leagueId } }),
        this.http.get('/standings', { params: { league: leagueId, season: this.season } }),
        this.http.get('/fixtures/rounds', { params: { league: leagueId, season: this.season, current: true } }),
      ]);

      const live: FixtureDto[] = (liveRes.data.response ?? []).map(this.mapFixture);
      const raw: any[] = standingsRes.data.response[0]?.league?.standings?.[0] ?? [];
      const standings: TeamStandingDto[] = raw.map(this.mapStanding);

      let round: LeagueRoundDto = { current: '', fixtures: [] };
      const roundName: string = roundData.data.response?.[0];
      if (roundName) {
        const fixturesRes = await this.http.get('/fixtures', {
          params: { league: leagueId, season: this.season, round: roundName },
        });
        round = {
          current: roundName,
          fixtures: (fixturesRes.data.response ?? []).map(this.mapFixture),
        };
      }

      return { live, standings, round };
    } catch (err) {
      this.logger.error(`Erro ao buscar estado da liga ${leagueId}`, err.message);
      return { live: [], standings: [], round: { current: '', fixtures: [] } };
    }
  }

  async getLeagueTeamFixtures(teamId: number, leagueId: number): Promise<FixtureDto[]> {
    if (leagueId === this.leagueId) {
      return this.getTeamFixtures(teamId);
    }

    if (this.useMock) {
      return this.mockService.getMockTeamFixtures(teamId, leagueId);
    }

    try {
      const { data } = await this.http.get('/fixtures', {
        params: { league: leagueId, season: this.season, team: teamId },
      });
      return (data.response ?? []).map(this.mapFixture);
    } catch (err) {
      this.logger.error(`Erro ao buscar partidas do time ${teamId} na liga ${leagueId}`, err.message);
      return [];
    }
  }

  async getLeagueRoundFixtures(roundNumber: number, leagueId: number): Promise<LeagueRoundDto> {
    if (leagueId === this.leagueId) {
      return this.getRoundFixtures(roundNumber);
    }

    if (this.useMock) {
      const fixtures = this.mockService.getMockRoundFixtures(roundNumber, leagueId);
      return { current: `Regular Season - ${roundNumber}`, fixtures };
    }

    try {
      const roundName = `Regular Season - ${roundNumber}`;
      const { data } = await this.http.get('/fixtures', {
        params: { league: leagueId, season: this.season, round: roundName },
      });
      return {
        current: roundName,
        fixtures: (data.response ?? []).map(this.mapFixture),
      };
    } catch (err) {
      this.logger.error(`Erro ao buscar rodada ${roundNumber} da liga ${leagueId}`, err.message);
      return { current: `Regular Season - ${roundNumber}`, fixtures: [] };
    }
  }

  async refreshAll(): Promise<void> {
    await Promise.all([
      this.refreshLive(),
      this.refreshStandings(),
      this.refreshCurrentRound(),
    ]);
  }

  async getTeamFixtures(teamId: number): Promise<FixtureDto[]> {
    if (this.useMock) {
      return this.mockService.getMockTeamFixtures(teamId);
    }
    try {
      const { data } = await this.http.get('/fixtures', {
        params: { league: this.leagueId, season: this.season, team: teamId },
      });
      return (data.response ?? []).map(this.mapFixture);
    } catch (err) {
      this.logger.error(`Erro ao buscar partidas do time ${teamId}`, err.message);
      return [];
    }
  }

  async getRoundFixtures(roundNumber: number): Promise<LeagueRoundDto> {
    if (this.useMock) {
      const fixtures = this.mockService.getMockRoundFixtures(roundNumber);
      return { current: `Regular Season - ${roundNumber}`, fixtures };
    }

    try {
      const roundName = `Regular Season - ${roundNumber}`;
      const { data } = await this.http.get('/fixtures', {
        params: { league: this.leagueId, season: this.season, round: roundName },
      });
      return {
        current: roundName,
        fixtures: (data.response ?? []).map(this.mapFixture),
      };
    } catch (err) {
      this.logger.error(`Erro ao buscar rodada ${roundNumber}`, err.message);
      return { current: `Regular Season - ${roundNumber}`, fixtures: [] };
    }
  }

  async getFixtureStatistics(fixtureId: number): Promise<FixtureStatisticsDto | null> {
    if (this.useMock) {
      return this.mockService.getMockFixtureStatistics(fixtureId);
    }
    try {
      const { data } = await this.http.get('/fixtures/statistics', {
        params: { fixture: fixtureId },
      });
      if (!data.response || data.response.length < 2) return null;
      const mapStats = (raw: any[]): TeamStatsDto => {
        const find = (type: string) => raw.find((s: any) => s.type === type)?.value ?? null;
        const parsePct = (v: any) => (typeof v === 'string' ? parseInt(v) : v);
        return {
          shots_on_goal: find('Shots on Goal'),
          shots_off_goal: find('Shots off Goal'),
          total_shots: find('Total Shots'),
          fouls: find('Fouls'),
          corner_kicks: find('Corner Kicks'),
          offsides: find('Offsides'),
          ball_possession: parsePct(find('Ball Possession')),
          yellow_cards: find('Yellow Cards'),
          red_cards: find('Red Cards'),
          goalkeeper_saves: find('Goalkeeper Saves'),
          total_passes: find('Total passes'),
          passes_accurate: find('Passes accurate'),
          passes_pct: parsePct(find('Passes %')),
        };
      };
      return {
        home: mapStats(data.response[0].statistics),
        away: mapStats(data.response[1].statistics),
      };
    } catch (err) {
      this.logger.error(`Erro ao buscar estatísticas da partida ${fixtureId}`, err.message);
      return null;
    }
  }

  getCachedState(): AppState {
    return {
      live: this.liveFixtures,
      standings: this.standings,
      round: this.currentRound,
    };
  }

  private mapFixture(raw: any): FixtureDto {
    return {
      id: raw.fixture.id,
      date: raw.fixture.date,
      status: {
        long: raw.fixture.status.long,
        short: raw.fixture.status.short,
        elapsed: raw.fixture.status.elapsed ?? null,
      },
      homeTeam: {
        id: raw.teams.home.id,
        name: raw.teams.home.name,
        logo: raw.teams.home.logo,
      },
      awayTeam: {
        id: raw.teams.away.id,
        name: raw.teams.away.name,
        logo: raw.teams.away.logo,
      },
      goals: {
        home: raw.goals.home,
        away: raw.goals.away,
      },
      round: raw.league.round,
      venue: raw.fixture.venue?.name ?? '',
    };
  }

  private mapStanding(raw: any): TeamStandingDto {
    return {
      rank: raw.rank,
      team: {
        id: raw.team.id,
        name: raw.team.name,
        logo: raw.team.logo,
      },
      points: raw.points,
      goalsDiff: raw.goalsDiff,
      played: raw.all.played,
      win: raw.all.win,
      draw: raw.all.draw,
      lose: raw.all.lose,
      goalsFor: raw.all.goals.for,
      goalsAgainst: raw.all.goals.against,
      form: raw.form ?? '',
    };
  }
}
