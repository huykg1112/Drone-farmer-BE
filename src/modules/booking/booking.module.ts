import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { Booking } from './entities/booking.entity';
import { BookingStatusLog } from './entities/booking-status-log.entity';
import { BookingPricing } from './entities/booking-pricing.entity';
import { BookingPriority } from './entities/booking-priority.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, BookingStatusLog, BookingPricing, BookingPriority])],
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService],
})
export class BookingModule {}
