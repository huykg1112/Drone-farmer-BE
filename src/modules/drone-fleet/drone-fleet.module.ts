import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DroneFleetController } from './drone-fleet.controller';
import { DroneFleetService } from './drone-fleet.service';
import { Drone } from './entities/drone.entity';
import { DroneModel } from './entities/drone-model.entity';
import { DroneAssignment } from './entities/drone-assignment.entity';
import { DroneMaintenanceLog } from './entities/drone-maintenance-log.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Drone, DroneModel, DroneAssignment, DroneMaintenanceLog]),
  ],
  controllers: [DroneFleetController],
  providers: [DroneFleetService],
  exports: [DroneFleetService],
})
export class DroneFleetModule {}
