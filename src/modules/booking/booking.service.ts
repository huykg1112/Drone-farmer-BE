import {
  Injectable, NotFoundException, ForbiddenException, BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Booking, BookingStatus } from './entities/booking.entity';
import { BookingStatusLog } from './entities/booking-status-log.entity';

const VALID_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  [BookingStatus.PENDING]: [BookingStatus.CONFIRMED, BookingStatus.CANCELLED],
  [BookingStatus.CONFIRMED]: [BookingStatus.ON_THE_WAY, BookingStatus.CANCELLED],
  [BookingStatus.ON_THE_WAY]: [BookingStatus.SPRAYING, BookingStatus.CANCELLED],
  [BookingStatus.SPRAYING]: [BookingStatus.COMPLETED],
  [BookingStatus.COMPLETED]: [],
  [BookingStatus.CANCELLED]: [],
};

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    @InjectRepository(BookingStatusLog) private logRepo: Repository<BookingStatusLog>,
    private dataSource: DataSource,
    private eventEmitter: EventEmitter2,
  ) {}

  async create(farmerId: string, data: Partial<Booking>): Promise<Booking> {
    const booking = await this.bookingRepo.save({
      ...data,
      farmerId,
      status: BookingStatus.PENDING,
    });
    this.eventEmitter.emit('booking.created', { bookingId: booking.id, farmerId });
    return booking;
  }

  async findByFarmer(farmerId: string): Promise<Booking[]> {
    return this.bookingRepo.find({
      where: { farmerId },
      order: { createdAt: 'DESC' },
    });
  }

  async findByOwner(ownerId: string): Promise<Booking[]> {
    return this.bookingRepo.find({
      where: { ownerId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Booking> {
    const booking = await this.bookingRepo.findOne({ where: { id } });
    if (!booking) throw new NotFoundException('Không tìm thấy booking');
    return booking;
  }

  async updateStatus(id: string, newStatus: BookingStatus, actorId: string): Promise<Booking> {
    return this.dataSource.transaction(async (manager) => {
      const booking = await manager.findOne(Booking, { where: { id } });
      if (!booking) throw new NotFoundException('Không tìm thấy booking');

      const allowed = VALID_TRANSITIONS[booking.status];
      if (!allowed.includes(newStatus)) {
        throw new BadRequestException(
          `Không thể chuyển trạng thái từ ${booking.status} sang ${newStatus}`,
        );
      }

      booking.status = newStatus;
      await manager.save(booking);
      await manager.save(BookingStatusLog, { bookingId: id, status: newStatus });

      this.eventEmitter.emit(`booking.status.${newStatus}`, {
        bookingId: id,
        farmerId: booking.farmerId,
        ownerId: booking.ownerId,
      });

      return booking;
    });
  }
}
