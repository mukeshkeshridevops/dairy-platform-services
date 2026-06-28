import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AppJwtModule } from '../../../shared/libs/auth/jwt.module';

@Module({
  imports: [AppJwtModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
