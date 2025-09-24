import { Controller, Get, Ip, Param, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { UserAgent } from './common/decorators/user-agent.decorator';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get(":slug")
  async clickLink(
    @Res() res: Response, 
    @Param("slug") shortenUrl: string,
    @UserAgent() userAgent: string,
    @Ip() ip: string
  ) {
    await this.appService.clickLink(res, shortenUrl, userAgent, ip)
  }
}
