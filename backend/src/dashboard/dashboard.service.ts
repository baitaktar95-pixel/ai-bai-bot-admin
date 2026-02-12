import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Subscriber } from '../common/entities/subscriber.entity';
import { Post } from '../common/entities/post.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Subscriber)
    private subscribersRepo: Repository<Subscriber>,
    @InjectRepository(Post)
    private postsRepo: Repository<Post>,
  ) {}

  async getDashboardStats() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Total subscribers
    const totalSubscribers = await this.subscribersRepo.count();

    // New subscribers (today, 7 days, 30 days)
    const newToday = await this.subscribersRepo.count({
      where: { firstSeen: Between(today, now) },
    });

    const newWeek = await this.subscribersRepo.count({
      where: { firstSeen: Between(weekAgo, now) },
    });

    const newMonth = await this.subscribersRepo.count({
      where: { firstSeen: Between(monthAgo, now) },
    });

    // Active users (last 24h, 7d, 30d)
    const activeToday = await this.subscribersRepo.count({
      where: { lastActive: Between(today, now) },
    });

    const activeWeek = await this.subscribersRepo.count({
      where: { lastActive: Between(weekAgo, now) },
    });

    const activeMonth = await this.subscribersRepo.count({
      where: { lastActive: Between(monthAgo, now) },
    });

    // Posts stats
    const totalPosts = await this.postsRepo.count();

    const postsToday = await this.postsRepo.count({
      where: { publishedAt: Between(today, now) },
    });

    const postsWeek = await this.postsRepo.count({
      where: { publishedAt: Between(weekAgo, now) },
    });

    const postsMonth = await this.postsRepo.count({
      where: { publishedAt: Between(monthAgo, now) },
    });

    // Total messages processed (sum of messageCount)
    const messagesResult = await this.subscribersRepo
      .createQueryBuilder('subscriber')
      .select('SUM(subscriber.messageCount)', 'total')
      .getRawOne();

    const totalMessages = parseInt(messagesResult?.total || '0');

    // Recent posts
    const recentPosts = await this.postsRepo.find({
      order: { publishedAt: 'DESC' },
      take: 5,
    });

    // Recent subscribers
    const recentSubscribers = await this.subscribersRepo.find({
      order: { firstSeen: 'DESC' },
      take: 5,
    });

    return {
      subscribers: {
        total: totalSubscribers,
        new: {
          today: newToday,
          week: newWeek,
          month: newMonth,
        },
        active: {
          today: activeToday,
          week: activeWeek,
          month: activeMonth,
        },
      },
      posts: {
        total: totalPosts,
        published: {
          today: postsToday,
          week: postsWeek,
          month: postsMonth,
        },
      },
      messages: {
        total: totalMessages,
      },
      recent: {
        posts: recentPosts,
        subscribers: recentSubscribers,
      },
      summary: {
        date: today.toISOString(),
        newSubscribers: newToday,
        activeSubs: activeToday,
        postsPublished: postsToday,
      },
    };
  }
}
