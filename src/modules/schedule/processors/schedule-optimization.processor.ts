import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { Logger } from '@nestjs/common';
import { ScheduleService } from '../schedule.service';

@Processor('schedule-optimization')
export class ScheduleOptimizationProcessor {
  private readonly logger = new Logger(ScheduleOptimizationProcessor.name);

  constructor(private scheduleService: ScheduleService) {}

  @Process('optimize')
  async handleOptimize(job: Job<{ teamId: string; date: string; bookingIds: string[] }>) {
    const { teamId, date, bookingIds } = job.data;
    this.logger.log(`Running VRP optimization for team ${teamId} on ${date}`);

    // TODO: Implement full VRP algorithm (Nearest Neighbor + 2-opt)
    // For now: simple sort by priority (pass-through order)
    const optimized = [...bookingIds];

    await this.scheduleService.saveOptimizedSchedule(teamId, date, optimized);
    this.logger.log(`Optimization complete for team ${teamId}`);
  }
}
