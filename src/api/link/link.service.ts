import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import type { ShortRequest } from './dto/short.dto';
import type { Link } from 'generated/prisma';
import type { StatsResponse } from './dto/stats.dto';
import { HttpService } from '@nestjs/axios';
import type { IpResponse } from './interfaces/ip.interface';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import type { City, UserAgent } from './interfaces/link.interface';

@Injectable()
export class LinkService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly httpService: HttpService
  ) { }
  private readonly logger: Logger = new Logger(LinkService.name)

  async shorten(userId: string, dto: ShortRequest): Promise<Link> {
    const slug = crypto.randomUUID().slice(0, 8)

    const link = this.prisma.link.create({
      data: {
        originalUrl: dto.url,
        shortenUrl: slug,
        user: {
          connect: {
            id: userId
          }
        }
      }
    })

    return link
  }

  async viewStats(userId: string, linkId: string): Promise<StatsResponse> {
    const link = await this.prisma.link.findFirst({
      where: {
        id: linkId
      },
      select: {
        id: true,
        originalUrl: true,
        shortenUrl: true,
        clicks: true,
        userId: true,
        createdAt: true,
        updatedAt: true
      }
    })

    if (!link || link.userId !== userId)
      throw new NotFoundException("Link not found")

    const userAgents: UserAgent[] = []
    const cities: City[] = []

    for (const click of link.clicks) {
      const { data } = await firstValueFrom(
        this.httpService.get<IpResponse>(`http://ip-api.com/json/${click.ip}`).pipe(
          catchError((error: AxiosError) => {
            this.logger.error(error.response.data);
            throw "Internal server error";
          }),
        ),
      );
      // City grouping
      const city = data.status === "success" ? `${data.city}, ${data.country}` : "Unknown"
      const cityIdx = cities.findIndex(c => c.name === city)
      if (cityIdx === -1)
        cities.push({ name: city, count: 1 })
      else cities[cityIdx].count++

      // User-agent grouping
      const uaIdx = userAgents.findIndex(ua => ua.name === click.userAgent)
      if (uaIdx === -1)
        userAgents.push({ name: click.userAgent, count: 1 })
      else userAgents[uaIdx].count++
    }

    return {
      id: link.id,
      originalUrl: link.originalUrl,
      shortenUrl: link.shortenUrl,
      userId: link.userId,
      userAgents,
      cities,
      totalClicks: link.clicks.length,
      createdAt: link.createdAt,
      updatedAt: link.updatedAt
    }
  }

  async getBySlug(shortenUrl: string): Promise<Link> {
    const link = await this.prisma.link.findFirst({
      where: {
        shortenUrl
      }
    })

    if (!link)
      throw new NotFoundException("Link not found")

    return link
  }

  async delete(userId: string, linkId: string): Promise<Link> {
    const link = await this.prisma.link.findFirst({
      where: {
        id: linkId
      }
    })

    if (!link || link.userId !== userId)
      throw new NotFoundException("Link not found")

    return await this.prisma.link.delete({
      where: {
        id: link.id
      }
    })
  }
}
