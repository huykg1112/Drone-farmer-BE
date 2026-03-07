import { Controller, Get, Put, Body, UseGuards, Post, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Users')
@Controller({ path: 'users', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('me/profile')
  @ApiOperation({ summary: 'Lấy thông tin profile của tôi' })
  getMyProfile(@CurrentUser('id') userId: string) {
    return this.userService.getProfile(userId);
  }

  @Put('me/profile')
  @ApiOperation({ summary: 'Cập nhật profile' })
  updateProfile(@CurrentUser('id') userId: string, @Body() body: any) {
    return this.userService.upsertProfile(userId, body);
  }

  @Post('me/devices')
  @ApiOperation({ summary: 'Đăng ký device token (push notification)' })
  registerDevice(
    @CurrentUser('id') userId: string,
    @Body() body: { deviceToken: string; deviceType: string },
  ) {
    return this.userService.registerDevice(userId, body.deviceToken, body.deviceType);
  }

  @Delete('me/devices/:token')
  @ApiOperation({ summary: 'Xóa device token' })
  removeDevice(@CurrentUser('id') userId: string, @Param('token') token: string) {
    return this.userService.removeDevice(userId, token);
  }
}
