import { Injectable } from '@nestjs/common';
import { ClickService } from './api/click/click.service';
import { Response } from 'express';

@Injectable()
export class AppService {
  constructor(private readonly clickService: ClickService) {}

  async clickLink(res: Response, shortenUrl: string, userAgent: string, ip: string) {
    const click = await this.clickService.add(shortenUrl, userAgent, ip)
    res.redirect(click.link.originalUrl)
  }
}
