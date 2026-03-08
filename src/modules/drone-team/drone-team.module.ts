import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DroneTeamController } from './drone-team.controller';
import { DroneTeamService } from './drone-team.service';
import { DroneOwner } from './entities/drone-owner.entity';
import { DroneTeam } from './entities/drone-team.entity';
import { DroneTeamMember } from './entities/drone-team-member.entity';
import { TeamRole } from './entities/team-role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DroneOwner, DroneTeam, DroneTeamMember, TeamRole])],
  controllers: [DroneTeamController],
  providers: [DroneTeamService],
  exports: [DroneTeamService],
})
export class DroneTeamModule {}
