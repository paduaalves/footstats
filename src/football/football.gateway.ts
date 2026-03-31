import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { FootballService } from './football.service';
import { FixtureDto, TeamStandingDto, LeagueRoundDto } from './interfaces/football.interface';

@WebSocketGateway({ cors: { origin: '*' } })
export class FootballGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(FootballGateway.name);
  private clientCount = 0;

  constructor(private readonly footballService: FootballService) {}

  handleConnection(client: Socket) {
    this.clientCount++;
    this.logger.log(`Cliente conectado: ${client.id} (total: ${this.clientCount})`);
    client.emit('initial-state', this.footballService.getCachedState());
  }

  handleDisconnect(client: Socket) {
    this.clientCount--;
    this.logger.log(`Cliente desconectado: ${client.id} (total: ${this.clientCount})`);
  }

  broadcastLive(data: FixtureDto[]) {
    this.server.emit('live-update', data);
  }

  broadcastStandings(data: TeamStandingDto[]) {
    this.server.emit('standings-update', data);
  }

  broadcastRound(data: LeagueRoundDto) {
    this.server.emit('round-update', data);
  }
}
