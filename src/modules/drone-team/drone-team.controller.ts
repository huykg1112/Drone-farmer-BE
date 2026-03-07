import {
  Controller, Get, Post, Delete, Body, Param, UseGuards, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DroneTeamService } from './drone-team.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Drone Teams')
@Controller({ path: 'drone-teams', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class DroneTeamController {
  constructor(private droneTeamService: DroneTeamService) {}

  @Post('owner/register')
  @ApiOperation({ summary: 'Đăng ký là Drone Owner' })
  registerOwner(@CurrentUser('id') userId: string, @Body() body: { companyName: string }) {
    return this.droneTeamService.registerOwner(userId, body.companyName);
  }

  @Get('teams')
  @ApiOperation({ summary: 'Danh sách đội của tôi' })
  async getTeams(@CurrentUser('id') userId: string) {
    const owner = await this.droneTeamService.findOwnerByUserId(userId);
    if (!owner) throw new NotFoundException('Chưa đăng ký Drone Owner');
    return this.droneTeamService.getTeams(owner.id);
  }

  @Post('teams')
  @ApiOperation({ summary: 'Tạo đội bay mới' })
  async createTeam(@CurrentUser('id') userId: string, @Body() body: { name: string }) {
    const owner = await this.droneTeamService.findOwnerByUserId(userId);
    if (!owner) throw new NotFoundException('Chưa đăng ký Drone Owner');
    return this.droneTeamService.createTeam(owner.id, body.name);
  }

  @Get('teams/:teamId/members')
  @ApiOperation({ summary: 'Danh sách thành viên trong đội' })
  getMembers(@Param('teamId') teamId: string) {
    return this.droneTeamService.getMembers(teamId);
  }

  @Post('teams/:teamId/members')
  @ApiOperation({ summary: 'Thêm thành viên vào đội' })
  addMember(
    @Param('teamId') teamId: string,
    @Body() body: { userId: string; roleId: string; isLeader?: boolean },
  ) {
    return this.droneTeamService.addMember(teamId, body.userId, body.roleId, body.isLeader);
  }

  @Delete('teams/:teamId/members/:userId')
  @ApiOperation({ summary: 'Xóa thành viên khỏi đội' })
  removeMember(@Param('teamId') teamId: string, @Param('userId') userId: string) {
    return this.droneTeamService.removeMember(teamId, userId);
  }
}
