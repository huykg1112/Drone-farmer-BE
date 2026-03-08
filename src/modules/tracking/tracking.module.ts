import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingGateway } from './tracking.gateway';
import { TrackingService } from './tracking.service';
import { TeamLocation } from './entities/team-location.entity';
import { LocationHistory } from './entities/location-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TeamLocation, LocationHistory])],
  providers: [TrackingGateway, TrackingService],
  exports: [TrackingService],
})
export class TrackingModule {}
