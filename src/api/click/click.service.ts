import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { LinkService } from '../link/link.service';
import type { ClickWithLink } from './types/click-with-link.type';

@Injectable()
export class ClickService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly linkService: LinkService
  ) {}

  async add(shortenUrl: string, userAgent: string, ip: string): Promise<ClickWithLink> {
    const link = await this.linkService.getBySlug(shortenUrl)
    return await this.prisma.click.create({
      data: {
        userAgent,
        ip,
        link: {
          connect: {
            id: link.id
          }
        }
      },
      include: {
        link: true
      }
    })
  }
}
