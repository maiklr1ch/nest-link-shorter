import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get<ConfigService>(ConfigService)

  app.use(cookieParser())

  app.useGlobalPipes(new ValidationPipe())
  
  await app.listen(config.getOrThrow<number>("PORT") ?? 3000);
}
bootstrap();
