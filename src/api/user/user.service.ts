import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from 'generated/prisma';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { RegisterRequest, RegisterResponse } from '../auth/dto/register.dto';
import { hashSync } from 'bcryptjs';
import { UserWithoutPassword } from './types/user-without-password.type';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: RegisterRequest): Promise<RegisterResponse> {
    const isExists = await this.isExists(dto.email, dto.name)
    if (isExists)
      throw new BadRequestException("User with given email or name already exists")

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        password: hashSync(dto.password, 11)
      }
    })

    const { password, ...res } = user

    return res
  }

  async getOne(email: string): Promise<User> {
    const res = await this.prisma.user.findFirst({
      where: {
        email
      }
    })

    if (!res)
      throw new UnauthorizedException("You are unauthorized")

    return res
  }

  async getOneById(id: string): Promise<UserWithoutPassword> {
    const res = await this.prisma.user.findFirst({
      where: {
        id
      },
      omit: {
        password: true
      }
    })

    if (!res)
      throw new UnauthorizedException("You are unauthorized")

    return res
  }

  async me(id: string) {
    const res = await this.prisma.user.findFirst({
      where: {
        id
      },
      omit: {
        password: true
      },
      include: {
        links: {
          include: {
            clicks: true
          }
        }
      }
    })

    if (!res)
      throw new UnauthorizedException("You are unauthorized")

    return res
  }

  private async isExists(email: string, name: string): Promise<boolean> {
    return !!(await this.prisma.user.count({
      where: {
        OR: [{
          email
        }, {
          name
        }]
      }
    }))
  }
}
