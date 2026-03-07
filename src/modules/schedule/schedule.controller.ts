import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ScheduleService } from './schedule.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';

@ApiTags('Schedule')
@Controller({ path: 'schedules', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class ScheduleController {
  constructor(private scheduleService: ScheduleService) {}

  @Get('teams/:teamId')
  @ApiOperation({ summary: 'Lấy lịch bay của đội theo ngày' })
  getTeamSchedule(@Param('teamId') teamId: string, @Query('date') date: string) {
    return this.scheduleService.getTeamSchedule(teamId, date);
  }

  @Post('optimize')
  @ApiOperation({ summary: 'Kích hoạt tối ưu lịch bay (VRP)' })
  optimize(@Body() body: { teamId: string; date: string; bookingIds: string[] }) {
    return this.scheduleService.triggerOptimization(body.teamId, body.date, body.bookingIds);
  }
}
