import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TeamLocation } from './entities/team-location.entity';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(TeamLocation) private locationRepo: Repository<TeamLocation>,
  ) {}

  async updateLocation(teamId: string, latitude: number, longitude: number): Promise<void> {
    await this.locationRepo.upsert(
      { teamId, latitude, longitude, updatedAt: new Date() },
      ['teamId'],
    );
  }

  async getCurrentLocation(teamId: string): Promise<TeamLocation | null> {
    return this.locationRepo.findOne({ where: { teamId } });
  }
}
