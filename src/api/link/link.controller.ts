import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { LinkService } from './link.service';
import type { ShortRequest } from './dto/short.dto';
import { Auth, User } from 'src/common/decorators';

@Controller('links')
export class LinkController {
  constructor(private readonly linkService: LinkService) { }

  @Auth()
  @Post()
  async shorten(@User("id") userId: string, @Body() dto: ShortRequest) {
    return await this.linkService.shorten(userId, dto)
  }

  @Auth()
  @Get(":linkId")
  async viewStats(@User("id") userId: string, @Param("linkId") linkId: string) {
    return await this.linkService.viewStats(userId, linkId)
  }

  @Auth()
  @Delete(":linkId")
  async delete(@User("id") userId: string, @Param("linkId") linkId: string) {
    return await this.linkService.viewStats(userId, linkId)
  }
}
