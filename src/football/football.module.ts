import { Module } from '@nestjs/common';
import { FootballService } from './football.service';
import { FootballGateway } from './football.gateway';
import { FootballScheduler } from './football.scheduler';
import { FootballController } from './football.controller';
import { MockModule } from '../mock/mock.module';

@Module({
  imports: [MockModule],
  providers: [FootballService, FootballGateway, FootballScheduler],
  controllers: [FootballController],
})
export class FootballModule {}
