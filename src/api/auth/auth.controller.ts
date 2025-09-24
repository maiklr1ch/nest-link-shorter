import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';
import type { LoginRequest, LoginResponse } from './dto/login.dto';
import type { RegisterRequest, RegisterResponse } from './dto/register.dto';
import type { RefreshResponse } from './dto/refresh.dto';
import { Auth, Cookies } from 'src/common/decorators';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  async login(@Res({ passthrough: true }) res: Response, @Body() dto: LoginRequest): Promise<LoginResponse> {
    return await this.authService.login(res, dto)
  }

  @Post('register')
  async register(@Res({ passthrough: true }) res: Response, @Body() dto: RegisterRequest): Promise<RegisterResponse> {
    return await this.authService.register(res, dto)
  }

  @Auth()
  @Get('refresh')
  async refresh(@Cookies("refreshToken") token: string): Promise<RefreshResponse> {
    return await this.authService.refresh(token)
  }

  @Auth()
  @Get('logout')
  async logout(@Res({ passthrough: true }) res: Response): Promise<boolean> {
    return await this.authService.logout(res)
  }
} 
