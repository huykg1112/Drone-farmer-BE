import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';
import { ScheduleController } from './schedule.controller';
import { ScheduleService } from './schedule.service';
import { ScheduleOptimizationProcessor } from './processors/schedule-optimization.processor';
import { FlightSchedule } from './entities/flight-schedule.entity';
import { FlightScheduleItem } from './entities/flight-schedule-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FlightSchedule, FlightScheduleItem]),
    BullModule.registerQueue({ name: 'schedule-optimization' }),
  ],
  controllers: [ScheduleController],
  providers: [ScheduleService, ScheduleOptimizationProcessor],
  exports: [ScheduleService],
})
export class ScheduleModule {}
