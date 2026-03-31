import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { FootballService } from './football.service';
import { FootballGateway } from './football.gateway';

@Injectable()
export class FootballScheduler {
  private readonly logger = new Logger(FootballScheduler.name);

  constructor(
    private readonly footballService: FootballService,
    private readonly footballGateway: FootballGateway,
  ) {}

  // A cada 1 minuto: atualiza placar ao vivo (somente se houver partidas em andamento)
  @Cron('*/1 * * * *')
  async liveTick() {
    if (!this.footballService.hasLiveGames) return;

    this.logger.debug('Live tick: atualizando partidas ao vivo');
    const live = await this.footballService.refreshLive();
    this.footballGateway.broadcastLive(live);
  }

  // A cada 10 minutos: atualiza tudo (classificação, rodada e ao vivo)
  @Cron('*/10 * * * *')
  async slowTick() {
    this.logger.log('Slow tick: atualizando classificação e rodada');
    const [standings, round, live] = await Promise.all([
      this.footballService.refreshStandings(),
      this.footballService.refreshCurrentRound(),
      this.footballService.refreshLive(),
    ]);

    this.footballGateway.broadcastStandings(standings);
    this.footballGateway.broadcastRound(round);
    this.footballGateway.broadcastLive(live);
  }
}
