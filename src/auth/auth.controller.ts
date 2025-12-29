import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, Res, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import type { Response, Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @HttpCode(201)
  @Post('register')
  async Register(@Body() newUser: CreateAuthDto) {
    return this.authService.register(newUser)
  }

  @HttpCode(200)
  @Post('verify')
  async register(@Body() { email, otp }) {
    return this.authService.verifyEmail(email, otp)
  }

  @HttpCode(200)
  @Post('resend-otp')
  async resend(@Body() { email }) {
    return this.authService.otpRend(email)
  }

  @HttpCode(200)
  @Post('login')
  async login(@Body() { email, password }, @Res({ passthrough: true }) res: Response,) {
    const { accessToken, refreshToken } = await this.authService.loginUser(email, password);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { accessToken };
  }

  @HttpCode(200)
  @Post('refresh')
  async refresh(@Req() req: Request<any, any, any, any>, @Res({ passthrough: true }) res: Response) {
    const refreshToken = req.cookies['refreshToken'];

    if (!refreshToken) throw new Error('No refresh token provided');

    const tokens = await this.authService.refreshToken(refreshToken);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { accessToken: tokens.accessToken };
  }
}

