import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    @InjectRepository(Notification) private notifRepo: Repository<Notification>,
  ) {}

  async create(
    userId: string,
    title: string,
    body: string,
    type?: string,
    payload?: Record<string, any>,
  ): Promise<Notification> {
    const notif = await this.notifRepo.save({ userId, title, body, type, payload });
    // TODO: Send via Firebase Admin SDK
    this.logger.log(`Push notification sent to user ${userId}: ${title}`);
    return notif;
  }

  async getForUser(userId: string): Promise<Notification[]> {
    return this.notifRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: 50,
    });
  }

  async markRead(id: string, userId: string): Promise<void> {
    await this.notifRepo.update({ id, userId }, { isRead: true });
  }

  // ── Domain Event Listeners ─────────────────────────────────────────────

  @OnEvent('booking.created')
  async onBookingCreated(event: { bookingId: string; farmerId: string }) {
    // TODO: lookup owner and notify them
    this.logger.log(`Event received: booking.created for ${event.bookingId}`);
  }

  @OnEvent('booking.status.confirmed')
  async onBookingConfirmed(event: { bookingId: string; farmerId: string }) {
    await this.create(event.farmerId, 'Booking đã xác nhận', 'Chủ máy bay đã xác nhận đơn của bạn', 'booking_confirmed');
  }

  @OnEvent('booking.status.completed')
  async onBookingCompleted(event: { bookingId: string; farmerId: string }) {
    await this.create(event.farmerId, 'Hoàn thành!', 'Công việc phun thuốc đã hoàn thành', 'job_completed');
  }

  @OnEvent('schedule.generated')
  async onScheduleGenerated(event: { scheduleId: string; teamId: string }) {
    this.logger.log(`Schedule generated for team ${event.teamId}`);
  }
}
