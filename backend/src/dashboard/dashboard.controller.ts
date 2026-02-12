import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { TelegramWebAppGuard } from '../auth/guards/telegram-webapp.guard';

@Controller('dashboard')
@UseGuards(TelegramWebAppGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  async getStats() {
    return this.dashboardService.getDashboardStats();
  }
}
