import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { ApiModule } from './api/api.module';
import { ConfigModule } from '@nestjs/config';
import { ClickModule } from './api/click/click.module';
import { LoggerMiddleware } from './common/middlewares';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    InfrastructureModule,
    ApiModule,
    ClickModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');
  }
}