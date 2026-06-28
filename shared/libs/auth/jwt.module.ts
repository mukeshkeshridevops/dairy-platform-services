import { JwtModule } from '@nestjs/jwt';

export const AppJwtModule = JwtModule.register({
  secret: process.env.JWT_SECRET,
  signOptions: { expiresIn: '7d' }
});
