import { Module } from '@nestjs/common';
import { LinkService } from './link.service';
import { LinkController } from './link.controller'; import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getHttpConfig } from 'src/config';
;

@Module({
  exports: [LinkService],
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: getHttpConfig
    })
  ],
  controllers: [LinkController],
  providers: [LinkService],
})
export class LinkModule { }
