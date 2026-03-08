import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards,
} from '@nestjs/common';
import { DroneFleetService } from './drone-fleet.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles, UserRole } from '../../shared/decorators/roles.decorator';

@Controller('drones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DroneFleetController {
  constructor(private readonly droneFleetService: DroneFleetService) {}

  // 6.1 GET /drones – Danh sách drone của tôi
  @Get()
  @Roles(UserRole.DRONE_OWNER)
  findAll() {
    // TODO: get ownerId from current user
  }

  // 6.2 POST /drones – Thêm drone mới
  @Post()
  @Roles(UserRole.DRONE_OWNER)
  create(@Body() body: any) {
    // TODO: implement
  }

  // 6.3 GET /drones/:id – Chi tiết drone
  @Get(':id')
  @Roles(UserRole.DRONE_OWNER)
  findOne(@Param('id') id: string) {
    return this.droneFleetService.findOneById(id);
  }

  // 6.4 PUT /drones/:id – Cập nhật thông tin drone
  @Put(':id')
  @Roles(UserRole.DRONE_OWNER)
  update(@Param('id') id: string, @Body() body: any) {
    return this.droneFleetService.updateDrone(id, body);
  }

  // 6.5 DELETE /drones/:id – Xóa drone
  @Delete(':id')
  @Roles(UserRole.DRONE_OWNER)
  remove(@Param('id') id: string) {
    return this.droneFleetService.deleteDrone(id);
  }

  // 6.6 POST /drones/:id/assign/:teamId – Gán drone cho đội bay
  @Post(':id/assign/:teamId')
  @Roles(UserRole.DRONE_OWNER)
  assign(@Param('id') id: string, @Param('teamId') teamId: string) {
    return this.droneFleetService.assignToTeam(id, teamId);
  }

  // 6.7 DELETE /drones/:id/assign – Bỏ gán drone khỏi đội
  @Delete(':id/assign')
  @Roles(UserRole.DRONE_OWNER)
  unassign(@Param('id') id: string) {
    return this.droneFleetService.unassign(id);
  }

  // 6.8 GET /drones/models – Danh sách model drone hỗ trợ
  @Get('models')
  findAllModels() {
    return this.droneFleetService.findAllModels();
  }

  // 6.9 POST /drones/:id/maintenance – Ghi log bảo trì drone
  @Post(':id/maintenance')
  @Roles(UserRole.DRONE_OWNER)
  addMaintenanceLog(@Param('id') id: string, @Body() body: any) {
    return this.droneFleetService.addMaintenanceLog({ droneId: id, ...body });
  }

  // 6.10 GET /drones/:id/maintenance – Lịch sử bảo trì drone
  @Get(':id/maintenance')
  @Roles(UserRole.DRONE_OWNER)
  getMaintenanceLogs(@Param('id') id: string) {
    return this.droneFleetService.getMaintenanceLogs(id);
  }
}
