import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    const hashed = await this.authService.hashPassword(body.password);
    return { message: 'User registered', password: hashed };
  }

  @Post('login')
  async login(@Body() body: any) {
    const token = await this.authService.generateToken({
      id: 1,
      phone: body.phone
    });
    return { token };
  }
}
