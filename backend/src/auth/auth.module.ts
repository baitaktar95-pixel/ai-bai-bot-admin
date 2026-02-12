import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TelegramWebAppGuard } from './guards/telegram-webapp.guard';

@Module({
  controllers: [AuthController],
  providers: [AuthService, TelegramWebAppGuard],
  exports: [AuthService, TelegramWebAppGuard],
})
export class AuthModule {}
