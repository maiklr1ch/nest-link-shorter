import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { compareSync } from 'bcryptjs'
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { JwtPayload } from './types/jwt.payload';
import type { Response } from 'express';
import type { LoginRequest, LoginResponse } from './dto/login.dto';
import type { RegisterRequest, RegisterResponse } from './dto/register.dto';
import type { RefreshResponse } from './dto/refresh.dto';

@Injectable()
export class AuthService {
  private readonly COOKIE_DOMAIN: string
  private readonly JWT_ACCESS_TOKEN_TTL: string
  private readonly JWT_REFRESH_TOKEN_TTL: string

  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {
    this.COOKIE_DOMAIN = configService.getOrThrow<string>("COOKIE_DOMAIN")
    this.JWT_ACCESS_TOKEN_TTL = configService.getOrThrow<string>("JWT_ACCESS_TOKEN_TTL")
    this.JWT_REFRESH_TOKEN_TTL = configService.getOrThrow<string>("JWT_REFRESH_TOKEN_TTL")
  }

  private generateTokens(id: string) {
    const payload: JwtPayload = { sub: id }

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_ACCESS_TOKEN_TTL
    })
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_REFRESH_TOKEN_TTL
    })

    return {
      accessToken,
      refreshToken
    }
  }

  private auth(res: Response, id: string) {
    const { accessToken, refreshToken } = this.generateTokens(id)
    this.setCookie(res, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
    return {
      accessToken
    }
  }

  private setCookie(res: Response, refreshToken: string, expires: Date) {
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      expires,
      domain: this.COOKIE_DOMAIN
    })
  }

  async refresh(token: string): Promise<RefreshResponse> {
    const { sub }: JwtPayload = this.jwtService.verify(token)

    return {
      accessToken: this.jwtService.sign({ sub }, {
        expiresIn: "1d"
      }),
    }
  }

  async login(res: Response, dto: LoginRequest): Promise<LoginResponse> {
    const user = await this.userService.getOne(dto.email)
    if (!compareSync(dto.password, user.password))
      throw new UnauthorizedException("You are unauthorized")

    return this.auth(res, user.id)
  }

  async register(res: Response, dto: RegisterRequest): Promise<RegisterResponse> {
    const user = await this.userService.create(dto)
    return user
  }

  async logout(res: Response): Promise<boolean> {
    this.setCookie(res, "", new Date(0))
    return true
  }
}
