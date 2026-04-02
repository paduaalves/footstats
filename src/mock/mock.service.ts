import { Injectable } from '@nestjs/common';
import {
  FixtureDto,
  TeamStandingDto,
  LeagueRoundDto,
  FixtureStatisticsDto,
  TeamStatsDto,
} from '../football/interfaces/football.interface';

const TEAMS_BRASILEIRAO = [
  { id: 121, name: 'Palmeiras',         logo: 'https://media.api-sports.io/football/teams/121.png' },
  { id: 127, name: 'Flamengo',          logo: 'https://media.api-sports.io/football/teams/127.png' },
  { id: 131, name: 'Corinthians',       logo: 'https://media.api-sports.io/football/teams/131.png' },
  { id: 126, name: 'São Paulo',         logo: 'https://media.api-sports.io/football/teams/126.png' },
  { id: 119, name: 'Internacional',     logo: 'https://media.api-sports.io/football/teams/119.png' },
  { id: 130, name: 'Grêmio',            logo: 'https://media.api-sports.io/football/teams/130.png' },
  { id: 124, name: 'Fluminense',        logo: 'https://media.api-sports.io/football/teams/124.png' },
  { id: 118, name: 'Atlético-MG',       logo: 'https://media.api-sports.io/football/teams/118.png' },
  { id: 122, name: 'Vasco da Gama',     logo: 'https://media.api-sports.io/football/teams/122.png' },
  { id: 1062, name: 'Cruzeiro',         logo: 'https://media.api-sports.io/football/teams/1062.png' },
  { id: 128, name: 'Fortaleza',         logo: 'https://media.api-sports.io/football/teams/128.png' },
  { id: 120, name: 'Botafogo',          logo: 'https://media.api-sports.io/football/teams/120.png' },
  { id: 1193, name: 'Bahia',            logo: 'https://media.api-sports.io/football/teams/1193.png' },
  { id: 116, name: 'Athletico-PR',      logo: 'https://media.api-sports.io/football/teams/116.png' },
  { id: 123, name: 'Santos',            logo: 'https://media.api-sports.io/football/teams/123.png' },
  { id: 1581, name: 'RB Bragantino',    logo: 'https://media.api-sports.io/football/teams/1581.png' },
  { id: 125, name: 'Ceará',             logo: 'https://media.api-sports.io/football/teams/125.png' },
  { id: 1533, name: 'Juventude',        logo: 'https://media.api-sports.io/football/teams/1533.png' },
  { id: 1105, name: 'Mirassol',         logo: 'https://media.api-sports.io/football/teams/1105.png' },
  { id: 144,  name: 'Sport Recife',     logo: 'https://media.api-sports.io/football/teams/144.png' },
];

const TEAMS_LA_LIGA = [
  { id: 541,  name: 'Real Madrid',      logo: 'https://media.api-sports.io/football/teams/541.png' },
  { id: 529,  name: 'Barcelona',        logo: 'https://media.api-sports.io/football/teams/529.png' },
  { id: 530,  name: 'Atlético Madrid',  logo: 'https://media.api-sports.io/football/teams/530.png' },
  { id: 533,  name: 'Villarreal',       logo: 'https://media.api-sports.io/football/teams/533.png' },
  { id: 543,  name: 'Real Betis',       logo: 'https://media.api-sports.io/football/teams/543.png' },
  { id: 548,  name: 'Real Sociedad',    logo: 'https://media.api-sports.io/football/teams/548.png' },
  { id: 531,  name: 'Athletic Club',    logo: 'https://media.api-sports.io/football/teams/531.png' },
  { id: 532,  name: 'Valencia',         logo: 'https://media.api-sports.io/football/teams/532.png' },
  { id: 536,  name: 'Sevilla',          logo: 'https://media.api-sports.io/football/teams/536.png' },
  { id: 546,  name: 'Getafe',           logo: 'https://media.api-sports.io/football/teams/546.png' },
  { id: 728,  name: 'Rayo Vallecano',   logo: 'https://media.api-sports.io/football/teams/728.png' },
  { id: 727,  name: 'Osasuna',          logo: 'https://media.api-sports.io/football/teams/727.png' },
  { id: 538,  name: 'Celta Vigo',       logo: 'https://media.api-sports.io/football/teams/538.png' },
  { id: 724,  name: 'Mallorca',         logo: 'https://media.api-sports.io/football/teams/724.png' },
  { id: 547,  name: 'Girona',           logo: 'https://media.api-sports.io/football/teams/547.png' },
  { id: 542,  name: 'Alavés',           logo: 'https://media.api-sports.io/football/teams/542.png' },
  { id: 715,  name: 'Granada',          logo: 'https://media.api-sports.io/football/teams/715.png' },
  { id: 853,  name: 'Las Palmas',       logo: 'https://media.api-sports.io/football/teams/853.png' },
  { id: 540,  name: 'Espanyol',         logo: 'https://media.api-sports.io/football/teams/540.png' },
  { id: 723,  name: 'Almería',          logo: 'https://media.api-sports.io/football/teams/723.png' },
];

const TEAMS_PREMIER_LEAGUE = [
  { id: 50,  name: 'Manchester City',  logo: 'https://media.api-sports.io/football/teams/50.png' },
  { id: 40,  name: 'Liverpool',        logo: 'https://media.api-sports.io/football/teams/40.png' },
  { id: 42,  name: 'Arsenal',          logo: 'https://media.api-sports.io/football/teams/42.png' },
  { id: 66,  name: 'Aston Villa',      logo: 'https://media.api-sports.io/football/teams/66.png' },
  { id: 47,  name: 'Tottenham',        logo: 'https://media.api-sports.io/football/teams/47.png' },
  { id: 49,  name: 'Chelsea',          logo: 'https://media.api-sports.io/football/teams/49.png' },
  { id: 34,  name: 'Newcastle',        logo: 'https://media.api-sports.io/football/teams/34.png' },
  { id: 33,  name: 'Manchester United',logo: 'https://media.api-sports.io/football/teams/33.png' },
  { id: 51,  name: 'Brighton',         logo: 'https://media.api-sports.io/football/teams/51.png' },
  { id: 55,  name: 'Brentford',        logo: 'https://media.api-sports.io/football/teams/55.png' },
  { id: 36,  name: 'Fulham',           logo: 'https://media.api-sports.io/football/teams/36.png' },
  { id: 48,  name: 'West Ham',         logo: 'https://media.api-sports.io/football/teams/48.png' },
  { id: 52,  name: 'Crystal Palace',   logo: 'https://media.api-sports.io/football/teams/52.png' },
  { id: 35,  name: 'Bournemouth',      logo: 'https://media.api-sports.io/football/teams/35.png' },
  { id: 45,  name: 'Everton',          logo: 'https://media.api-sports.io/football/teams/45.png' },
  { id: 39,  name: 'Wolves',           logo: 'https://media.api-sports.io/football/teams/39.png' },
  { id: 46,  name: 'Leicester',        logo: 'https://media.api-sports.io/football/teams/46.png' },
  { id: 41,  name: 'Southampton',      logo: 'https://media.api-sports.io/football/teams/41.png' },
  { id: 44,  name: 'Burnley',          logo: 'https://media.api-sports.io/football/teams/44.png' },
  { id: 57,  name: 'Ipswich',          logo: 'https://media.api-sports.io/football/teams/57.png' },
];

const VENUES_LA_LIGA: Record<number, string> = {
  541: 'Santiago Bernabéu', 529: 'Camp Nou', 530: 'Metropolitano',
  533: 'Estadio de la Cerámica', 543: 'Benito Villamarín', 548: 'Reale Arena',
  531: 'San Mamés', 532: 'Mestalla', 536: 'Ramón Sánchez-Pizjuán',
  546: 'Coliseum', 728: 'Estadio de Vallecas', 727: 'El Sadar',
  538: 'Abanca-Balaídos', 724: 'Visit Mallorca Estadi', 547: 'Estadi Montilivi',
  542: 'Mendizorroza', 715: 'Nuevo Los Cármenes', 853: 'Gran Canaria',
  540: 'RCDE Stadium', 723: 'Juegos del Mediterráneo',
};

const VENUES_PREMIER_LEAGUE: Record<number, string> = {
  50: 'Etihad Stadium', 40: 'Anfield', 42: 'Emirates Stadium',
  66: 'Villa Park', 47: 'Tottenham Hotspur Stadium', 49: 'Stamford Bridge',
  34: 'St. James\' Park', 33: 'Old Trafford', 51: 'Falmer Stadium',
  55: 'Gtech Community Stadium', 36: 'Craven Cottage', 48: 'London Stadium',
  52: 'Selhurst Park', 35: 'Vitality Stadium', 45: 'Goodison Park',
  39: 'Molineux', 46: 'King Power Stadium', 41: 'St. Mary\'s',
  44: 'Turf Moor', 57: 'Portman Road',
};

const VENUES_BRASILEIRAO: Record<number, string> = {
  121: 'Allianz Parque', 127: 'Maracanã', 131: 'Neo Química Arena',
  126: 'Morumbis', 119: 'Beira-Rio', 130: 'Arena do Grêmio',
  124: 'Maracanã', 118: 'Arena MRV', 122: 'São Januário',
  1062: 'Mineirão', 128: 'Arena Castelão', 120: 'Estádio Nilton Santos',
  1193: 'Arena Fonte Nova', 116: 'Arena da Baixada', 123: 'Vila Belmiro',
  1581: 'Nabi Abi Chedid', 125: 'Arena Castelão', 1533: 'Alfredo Jaconi',
  1105: 'Arena Mirassol', 144: 'Arena Pernambuco',
};

@Injectable()
export class MockService {
  private getTeams(leagueId: number) {
    if (leagueId === 140) return TEAMS_LA_LIGA;
    if (leagueId === 39)  return TEAMS_PREMIER_LEAGUE;
    return TEAMS_BRASILEIRAO;
  }

  private getVenues(leagueId: number): Record<number, string> {
    if (leagueId === 140) return VENUES_LA_LIGA;
    if (leagueId === 39)  return VENUES_PREMIER_LEAGUE;
    return VENUES_BRASILEIRAO;
  }

  getMockLiveFixtures(leagueId = 71): FixtureDto[] {
    const TEAMS = this.getTeams(leagueId);
    const now = new Date().toISOString();
    return [
      {
        id: leagueId * 100 + 1,
        date: now,
        status: { long: 'First Half', short: '1H', elapsed: 34 },
        homeTeam: TEAMS[0],
        awayTeam: TEAMS[1],
        goals: { home: 1, away: 0 },
        round: 'Regular Season - 5',
        venue: this.getVenues(leagueId)[TEAMS[0].id] ?? '',
      },
      {
        id: leagueId * 100 + 2,
        date: now,
        status: { long: 'Second Half', short: '2H', elapsed: 67 },
        homeTeam: TEAMS[3],
        awayTeam: TEAMS[4],
        goals: { home: 2, away: 2 },
        round: 'Regular Season - 5',
        venue: this.getVenues(leagueId)[TEAMS[3].id] ?? '',
      },
      {
        id: leagueId * 100 + 3,
        date: now,
        status: { long: 'Halftime', short: 'HT', elapsed: 45 },
        homeTeam: TEAMS[7],
        awayTeam: TEAMS[9],
        goals: { home: 0, away: 1 },
        round: 'Regular Season - 5',
        venue: this.getVenues(leagueId)[TEAMS[7].id] ?? '',
      },
    ];
  }

  getMockStandings(leagueId = 71): TeamStandingDto[] {
    const TEAMS = this.getTeams(leagueId);
    const data = [
      [TEAMS[0],  78, 35, 23, 6, 9, 65, 30, 'WWWWD'],
      [TEAMS[1],  75, 35, 22, 9, 4, 72, 32, 'WWLWW'],
      [TEAMS[7],  72, 35, 20, 12, 3, 60, 28, 'WDWWW'],
      [TEAMS[3],  68, 35, 19, 11, 5, 55, 30, 'WWDLW'],
      [TEAMS[4],  65, 35, 18, 11, 6, 58, 35, 'WDWLD'],
      [TEAMS[11], 62, 35, 17, 11, 7, 52, 38, 'WLWWW'],
      [TEAMS[5],  60, 35, 16, 12, 7, 50, 36, 'DWWLW'],
      [TEAMS[2],  58, 35, 15, 13, 7, 48, 40, 'LWWWW'],
      [TEAMS[10], 55, 35, 14, 13, 8, 45, 38, 'WWDLD'],
      [TEAMS[6],  52, 35, 13, 13, 9, 42, 40, 'DLWDW'],
      [TEAMS[13], 50, 35, 13, 11, 11, 40, 42, 'WLDDW'],
      [TEAMS[9],  48, 35, 12, 12, 11, 38, 44, 'DWWLL'],
      [TEAMS[15], 46, 35, 11, 13, 11, 36, 42, 'LWDDW'],
      [TEAMS[12], 44, 35, 11, 11, 13, 38, 48, 'LLWDW'],
      [TEAMS[8],  42, 35, 10, 12, 13, 35, 50, 'DDLWL'],
      [TEAMS[14], 38, 35, 9,  11, 15, 32, 52, 'WLLDD'],
      [TEAMS[16], 36, 35, 8,  12, 15, 30, 55, 'LLLWW'],
      [TEAMS[18], 33, 35, 8,  9,  18, 28, 58, 'LDLLW'],
      [TEAMS[17], 30, 35, 7,  9,  19, 26, 62, 'LLLLD'],
      [TEAMS[19], 25, 35, 5,  10, 20, 22, 70, 'LLLDL'],
    ];

    return data.map(([team, pts, played, win, draw, lose, gf, ga, form], i) => ({
      rank: i + 1,
      team: team as any,
      points: pts as number,
      goalsDiff: (gf as number) - (ga as number),
      played: played as number,
      win: win as number,
      draw: draw as number,
      lose: lose as number,
      goalsFor: gf as number,
      goalsAgainst: ga as number,
      form: form as string,
    }));
  }

  getMockCurrentRound(leagueId = 71): LeagueRoundDto {
    const TEAMS = this.getTeams(leagueId);
    const venues = this.getVenues(leagueId);
    const makeDate = (h: number) => {
      const d = new Date();
      d.setHours(h, 0, 0, 0);
      return d.toISOString();
    };

    const base = leagueId * 100;
    const fixtures: FixtureDto[] = [
      { id: base + 1, date: makeDate(16), status: { long: 'First Half',  short: '1H', elapsed: 34 }, homeTeam: TEAMS[0],  awayTeam: TEAMS[1],  goals: { home: 1, away: 0 }, round: 'Regular Season - 5', venue: venues[TEAMS[0].id] ?? '' },
      { id: base + 2, date: makeDate(16), status: { long: 'Second Half', short: '2H', elapsed: 67 }, homeTeam: TEAMS[3],  awayTeam: TEAMS[4],  goals: { home: 2, away: 2 }, round: 'Regular Season - 5', venue: venues[TEAMS[3].id] ?? '' },
      { id: base + 3, date: makeDate(16), status: { long: 'Halftime',    short: 'HT', elapsed: 45 }, homeTeam: TEAMS[7],  awayTeam: TEAMS[9],  goals: { home: 0, away: 1 }, round: 'Regular Season - 5', venue: venues[TEAMS[7].id] ?? '' },
      { id: base + 4, date: makeDate(18), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[2],  awayTeam: TEAMS[5],  goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[2].id] ?? '' },
      { id: base + 5, date: makeDate(18), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[11], awayTeam: TEAMS[6],  goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[11].id] ?? '' },
      { id: base + 6, date: makeDate(20), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[8],  awayTeam: TEAMS[10], goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[8].id] ?? '' },
      { id: base + 7, date: makeDate(20), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[12], awayTeam: TEAMS[13], goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[12].id] ?? '' },
      { id: base + 8, date: makeDate(20), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[15], awayTeam: TEAMS[14], goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[15].id] ?? '' },
      { id: base + 9, date: makeDate(20), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[16], awayTeam: TEAMS[17], goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[16].id] ?? '' },
      { id: base + 10, date: makeDate(20), status: { long: 'Not Started', short: 'NS', elapsed: null }, homeTeam: TEAMS[18], awayTeam: TEAMS[19], goals: { home: null, away: null }, round: 'Regular Season - 5', venue: venues[TEAMS[18].id] ?? '' },
    ];

    return { current: 'Regular Season - 5', fixtures };
  }

  getMockHasLiveGames(): boolean {
    return true;
  }

  getMockTeamFixtures(teamId: number, leagueId = 71): FixtureDto[] {
    const TEAMS = this.getTeams(leagueId);
    const venues = this.getVenues(leagueId);
    const team = TEAMS.find(t => t.id === teamId);
    if (!team) return [];

    const standings = this.getMockStandings(leagueId);
    const standing = standings.find(s => s.team.id === teamId);
    const opponents = TEAMS.filter(t => t.id !== teamId);

    const wins = standing?.win ?? 10;
    const draws = standing?.draw ?? 5;
    const losses = standing?.lose ?? (35 - wins - draws);

    const resultPool: ('W' | 'D' | 'L')[] = [
      ...Array(wins).fill('W'),
      ...Array(draws).fill('D'),
      ...Array(losses).fill('L'),
    ];

    // Deterministic shuffle seeded by teamId
    for (let i = resultPool.length - 1; i > 0; i--) {
      const j = (i * 31 + (teamId % 97)) % (i + 1);
      [resultPool[i], resultPool[j]] = [resultPool[j], resultPool[i]];
    }

    const TOTAL_ROUNDS = 38;
    const PLAYED = standing?.played ?? 35;
    const fixtures: FixtureDto[] = [];

    for (let round = 1; round <= TOTAL_ROUNDS; round++) {
      const opp = opponents[(round - 1) % opponents.length];
      const isHome = round % 2 === (teamId % 2);
      const home = isHome ? team : opp;
      const away = isHome ? opp : team;
      const venue = isHome ? (venues[teamId] ?? '') : (venues[opp.id] ?? '');
      const roundLabel = `Regular Season - ${round}`;

      if (round <= PLAYED) {
        const res = resultPool[round - 1] ?? 'D';
        const [hg, ag] = this.mockGoals(res, isHome, round);

        const d = new Date();
        d.setDate(d.getDate() - (PLAYED - round) * 7 - 2);
        d.setHours(16 + (round % 5), 0, 0, 0);

        fixtures.push({
          id: 9000 + (teamId % 1000) + round,
          date: d.toISOString(),
          status: { long: 'Match Finished', short: 'FT', elapsed: null },
          homeTeam: home, awayTeam: away,
          goals: { home: hg, away: ag },
          round: roundLabel, venue,
        });
      } else {
        const d = new Date();
        d.setDate(d.getDate() + (round - PLAYED) * 7);
        d.setHours(20, 0, 0, 0);

        fixtures.push({
          id: 9000 + (teamId % 1000) + round,
          date: d.toISOString(),
          status: { long: 'Not Started', short: 'NS', elapsed: null },
          homeTeam: home, awayTeam: away,
          goals: { home: null, away: null },
          round: roundLabel, venue,
        });
      }
    }

    return fixtures;
  }

  readonly CURRENT_ROUND_NUMBER = 5;
  readonly TOTAL_ROUNDS = 38;

  getMockRoundFixtures(roundNumber: number, leagueId = 71): FixtureDto[] {
    const TEAMS = this.getTeams(leagueId);
    const venues = this.getVenues(leagueId);

    if (roundNumber === this.CURRENT_ROUND_NUMBER) {
      return this.getMockCurrentRound(leagueId).fixtures;
    }

    if (roundNumber < 1 || roundNumber > this.TOTAL_ROUNDS) return [];

    const n = TEAMS.length; // 20
    const half = n / 2;
    const fixed = TEAMS[0];
    const rotating = TEAMS.slice(1); // 19 teams

    const slot = (roundNumber - 1) % (n - 1);
    const isSecondLeg = roundNumber > n - 1;
    const rotated = [...rotating.slice(slot), ...rotating.slice(0, slot)];
    const circle = [fixed, ...rotated];

    const roundLabel = `Regular Season - ${roundNumber}`;
    const isPast = roundNumber < this.CURRENT_ROUND_NUMBER;

    const baseDate = new Date();
    baseDate.setHours(0, 0, 0, 0);
    const daysDiff = (roundNumber - this.CURRENT_ROUND_NUMBER) * 7;

    return Array.from({ length: half }, (_, i) => {
      let home = circle[i];
      let away = circle[n - 1 - i];
      if (isSecondLeg) [home, away] = [away, home];

      const matchDate = new Date(baseDate);
      matchDate.setDate(matchDate.getDate() + daysDiff);
      matchDate.setHours(16 + (i % 5), 0, 0, 0);

      if (isPast) {
        const hash = (roundNumber * 17 + i * 7) % 15;
        return {
          id: leagueId * 10000 + roundNumber * 100 + i,
          date: matchDate.toISOString(),
          status: { long: 'Match Finished', short: 'FT', elapsed: null },
          homeTeam: home,
          awayTeam: away,
          goals: { home: Math.floor(hash / 5), away: hash % 3 },
          round: roundLabel,
          venue: venues[home.id] ?? '',
        };
      }

      return {
        id: leagueId * 10000 + roundNumber * 100 + i,
        date: matchDate.toISOString(),
        status: { long: 'Not Started', short: 'NS', elapsed: null },
        homeTeam: home,
        awayTeam: away,
        goals: { home: null, away: null },
        round: roundLabel,
        venue: venues[home.id] ?? '',
      };
    });
  }

  getMockFixtureStatistics(fixtureId: number): FixtureStatisticsDto | null {
    const r = (offset: number, min: number, max: number): number => {
      const h = Math.abs((fixtureId * 2654435761 + offset * 1013904223) & 0x7fffffff);
      return min + (h % (max - min + 1));
    };

    const homePoss = r(1, 35, 65);
    const awayPoss = 100 - homePoss;
    const homeTotalShots = r(2, 8, 20);
    const awayTotalShots = r(3, 5, 18);
    const homeShotsOnGoal = Math.min(r(4, 2, 8), homeTotalShots);
    const awayShotsOnGoal = Math.min(r(5, 1, 7), awayTotalShots);
    const homeShotsOff = Math.min(r(6, 1, 6), homeTotalShots - homeShotsOnGoal);
    const awayShotsOff = Math.min(r(7, 1, 5), awayTotalShots - awayShotsOnGoal);
    const homePasses = r(8, 280, 550);
    const awayPasses = r(9, 220, 500);
    const homePassPct = r(10, 70, 92);
    const awayPassPct = r(11, 65, 90);

    const makeTeam = (
      shotsOn: number, shotsOff: number, totalShots: number,
      foulsOff: number, passes: number, passPct: number, poss: number,
      oppShotsOn: number, o: number,
    ): TeamStatsDto => ({
      shots_on_goal: shotsOn,
      shots_off_goal: shotsOff,
      total_shots: totalShots,
      fouls: r(foulsOff, 5, 18),
      corner_kicks: r(foulsOff + 1, 1, 10),
      offsides: r(foulsOff + 2, 0, 5),
      ball_possession: poss,
      yellow_cards: r(o, 0, 3),
      red_cards: r(o + 1, 0, 10) > 8 ? 1 : 0,
      goalkeeper_saves: oppShotsOn,
      total_passes: passes,
      passes_accurate: Math.round(passes * passPct / 100),
      passes_pct: passPct,
    });

    return {
      home: makeTeam(homeShotsOnGoal, homeShotsOff, homeTotalShots, 12, homePasses, homePassPct, homePoss, awayShotsOnGoal, 20),
      away: makeTeam(awayShotsOnGoal, awayShotsOff, awayTotalShots, 17, awayPasses, awayPassPct, awayPoss, homeShotsOnGoal, 25),
    };
  }

  private mockGoals(result: 'W' | 'D' | 'L', teamIsHome: boolean, round: number): [number, number] {
    const v = round % 5;
    if (result === 'D') {
      const g = [0, 1, 2, 1, 0][v];
      return [g, g];
    }
    const wScore: [number, number][] = [[2, 0], [1, 0], [3, 1], [2, 1], [3, 0]];
    const lScore: [number, number][] = [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3]];
    const [tg, og] = (result === 'W' ? wScore : lScore)[v];
    return teamIsHome ? [tg, og] : [og, tg];
  }
}
