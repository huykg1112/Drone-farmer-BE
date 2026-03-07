import {
  Controller, Get, Post, Put, Delete, Body, Param, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FarmService } from './farm.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Farms')
@Controller({ path: 'farms', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class FarmController {
  constructor(private farmService: FarmService) {}

  @Get()
  @ApiOperation({ summary: 'Danh sách đất của tôi' })
  getMyFarms(@CurrentUser('id') userId: string) {
    return this.farmService.findByOwner(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Tạo mảnh đất mới' })
  create(@CurrentUser('id') userId: string, @Body() body: any) {
    return this.farmService.create(userId, body);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Chi tiết một mảnh đất' })
  getOne(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.farmService.findById(id, userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Cập nhật thông tin mảnh đất' })
  update(@Param('id') id: string, @CurrentUser('id') userId: string, @Body() body: any) {
    return this.farmService.update(id, userId, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa mảnh đất' })
  delete(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.farmService.delete(id, userId);
  }
}
