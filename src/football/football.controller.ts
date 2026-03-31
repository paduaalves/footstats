import { Controller, Get, Param } from '@nestjs/common';
import { FootballService } from './football.service';

@Controller('api/football')
export class FootballController {
  constructor(private readonly footballService: FootballService) {}

  @Get('state')
  getState() {
    return this.footballService.getCachedState();
  }

  @Get('standings')
  getStandings() {
    return this.footballService.getCachedState().standings;
  }

  @Get('live')
  getLive() {
    return this.footballService.getCachedState().live;
  }

  @Get('round')
  getRound() {
    return this.footballService.getCachedState().round;
  }

  @Get('team/:teamId/fixtures')
  getTeamFixtures(@Param('teamId') teamId: string) {
    return this.footballService.getTeamFixtures(+teamId);
  }

  @Get('fixture/:fixtureId/statistics')
  getFixtureStatistics(@Param('fixtureId') fixtureId: string) {
    return this.footballService.getFixtureStatistics(+fixtureId);
  }
}
