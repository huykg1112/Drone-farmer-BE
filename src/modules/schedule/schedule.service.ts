import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { FlightSchedule } from './entities/flight-schedule.entity';
import { FlightScheduleItem } from './entities/flight-schedule-item.entity';

@Injectable()
export class ScheduleService {
  constructor(
    @InjectRepository(FlightSchedule) private scheduleRepo: Repository<FlightSchedule>,
    @InjectRepository(FlightScheduleItem) private itemRepo: Repository<FlightScheduleItem>,
    @InjectQueue('schedule-optimization') private vrpQueue: Queue,
    private eventEmitter: EventEmitter2,
  ) {}

  async getTeamSchedule(teamId: string, date: string): Promise<FlightSchedule | null> {
    return this.scheduleRepo.findOne({
      where: { teamId, scheduleDate: new Date(date) as any },
      relations: ['items', 'items.booking'],
    });
  }

  async triggerOptimization(teamId: string, date: string, bookingIds: string[]): Promise<void> {
    await this.vrpQueue.add(
      'optimize',
      { teamId, date, bookingIds },
      { attempts: 3, backoff: { type: 'exponential', delay: 5000 } },
    );
  }

  async saveOptimizedSchedule(
    teamId: string,
    date: string,
    orderedBookingIds: string[],
  ): Promise<FlightSchedule> {
    let schedule = await this.scheduleRepo.findOne({
      where: { teamId, scheduleDate: new Date(date) as any },
    });

    if (!schedule) {
      schedule = await this.scheduleRepo.save({ teamId, scheduleDate: new Date(date) });
    }

    await this.itemRepo.delete({ scheduleId: schedule.id });

    const items = orderedBookingIds.map((bookingId, idx) => ({
      scheduleId: schedule.id,
      bookingId,
      orderIndex: idx,
    }));
    await this.itemRepo.save(items);

    this.eventEmitter.emit('schedule.generated', { scheduleId: schedule.id, teamId });
    return schedule;
  }
}
