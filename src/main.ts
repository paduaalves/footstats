import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: ['log', 'warn', 'error'] });
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\n🇧🇷 Brasileirão Live rodando em http://localhost:${port}\n`);
}

bootstrap();
