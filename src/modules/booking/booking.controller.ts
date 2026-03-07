import {
  Controller, Get, Post, Patch, Body, Param, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BookingService } from './booking.service';
import { BookingStatus } from './entities/booking.entity';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Bookings')
@Controller({ path: 'bookings', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class BookingController {
  constructor(private bookingService: BookingService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo booking mới (Nông dân)' })
  create(@CurrentUser('id') userId: string, @Body() body: any) {
    return this.bookingService.create(userId, body);
  }

  @Get('my')
  @ApiOperation({ summary: 'Danh sách booking của tôi (Nông dân)' })
  getMyBookings(@CurrentUser('id') userId: string) {
    return this.bookingService.findByFarmer(userId);
  }

  @Get('owner')
  @ApiOperation({ summary: 'Danh sách booking nhận được (Drone Owner)' })
  getOwnerBookings(@CurrentUser('id') userId: string) {
    return this.bookingService.findByOwner(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Chi tiết booking' })
  getOne(@Param('id') id: string) {
    return this.bookingService.findById(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Cập nhật trạng thái booking' })
  updateStatus(
    @Param('id') id: string,
    @CurrentUser('id') actorId: string,
    @Body('status') status: BookingStatus,
  ) {
    return this.bookingService.updateStatus(id, status, actorId);
  }
}
