import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHmac } from 'crypto';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  photo_url?: string;
}

@Injectable()
export class AuthService {
  private readonly botToken: string;
  private readonly adminUserIds: number[];

  constructor() {
    this.botToken = process.env.TELEGRAM_BOT_TOKEN;
    this.adminUserIds = (process.env.ADMIN_USER_IDS || '')
      .split(',')
      .map((id) => parseInt(id.trim()))
      .filter((id) => !isNaN(id));
  }

  /**
   * Validate Telegram WebApp initData
   * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
   */
  validateTelegramWebAppData(initData: string): TelegramUser {
    const parsed = new URLSearchParams(initData);
    const hash = parsed.get('hash');
    parsed.delete('hash');

    // Sort params alphabetically
    const dataCheckString = Array.from(parsed.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('\n');

    // Create secret key
    const secretKey = createHmac('sha256', 'WebAppData').update(this.botToken).digest();

    // Calculate hash
    const calculatedHash = createHmac('sha256', secretKey)
      .update(dataCheckString)
      .digest('hex');

    // Verify hash
    if (calculatedHash !== hash) {
      throw new UnauthorizedException('Invalid Telegram WebApp data');
    }

    // Parse user data
    const userJson = parsed.get('user');
    if (!userJson) {
      throw new UnauthorizedException('User data not found');
    }

    const user: TelegramUser = JSON.parse(userJson);

    // Check if user is admin
    if (!this.adminUserIds.includes(user.id)) {
      throw new UnauthorizedException('Access denied. Not an admin user.');
    }

    // Check auth_date (data should not be older than 24 hours)
    const authDate = parseInt(parsed.get('auth_date') || '0');
    const now = Math.floor(Date.now() / 1000);
    const maxAge = 24 * 60 * 60; // 24 hours

    if (now - authDate > maxAge) {
      throw new UnauthorizedException('Auth data expired');
    }

    return user;
  }

  /**
   * Check if user is admin
   */
  isAdmin(userId: number): boolean {
    return this.adminUserIds.includes(userId);
  }

  /**
   * Get admin user IDs
   */
  getAdminUserIds(): number[] {
    return this.adminUserIds;
  }
}
