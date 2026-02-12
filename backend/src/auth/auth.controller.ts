import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  verify(@Body('initData') initData: string) {
    const user = this.authService.validateTelegramWebAppData(initData);

    return {
      success: true,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        username: user.username,
        languageCode: user.language_code,
        photoUrl: user.photo_url,
        isAdmin: this.authService.isAdmin(user.id),
      },
    };
  }

  @Post('check-admin')
  @HttpCode(HttpStatus.OK)
  checkAdmin(@Body('userId') userId: number) {
    return {
      isAdmin: this.authService.isAdmin(userId),
    };
  }
}
