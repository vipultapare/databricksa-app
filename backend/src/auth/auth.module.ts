import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { DatabricksStrategy } from './DatabricksStrategy';

@Module({
  imports: [
    PassportModule,
  ],
  providers: [AuthService, DatabricksStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
