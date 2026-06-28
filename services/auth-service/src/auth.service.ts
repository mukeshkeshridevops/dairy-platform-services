import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async hashPassword(password: string) {
    return bcrypt.hash(password, 10);
  }

  async generateToken(user: any) {
    return this.jwtService.sign({
      sub: user.id,
      phone: user.phone
    });
  }
}
