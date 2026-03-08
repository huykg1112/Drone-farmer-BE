import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OnEvent } from '@nestjs/event-emitter';
import { UserProfile } from './entities/user-profile.entity';
import { UserDevice } from './entities/user-device.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserProfile) private profileRepo: Repository<UserProfile>,
    @InjectRepository(UserDevice) private deviceRepo: Repository<UserDevice>,
  ) {}

  async getProfile(userId: string): Promise<UserProfile> {
    let profile = await this.profileRepo.findOne({ where: { userId } });
    if (!profile) {
      // Lazy-create empty profile on first access
      profile = await this.profileRepo.save({ userId });
    }
    return profile;
  }

  @OnEvent('auth.user.registered')
  async onUserRegistered(event: { userId: string }): Promise<void> {
    const exists = await this.profileRepo.findOne({ where: { userId: event.userId } });
    if (!exists) {
      await this.profileRepo.save({ userId: event.userId });
    }
  }

  async upsertProfile(userId: string, data: Partial<UserProfile>): Promise<UserProfile> {
    await this.profileRepo.upsert({ ...data, userId }, ['userId']);
    return this.getProfile(userId);
  }

  async registerDevice(userId: string, deviceToken: string, deviceType: string): Promise<UserDevice> {
    const existing = await this.deviceRepo.findOne({ where: { userId, deviceToken } });
    if (existing) return existing;
    return this.deviceRepo.save({ userId, deviceToken, deviceType });
  }

  async removeDevice(userId: string, deviceToken: string): Promise<void> {
    await this.deviceRepo.delete({ userId, deviceToken });
  }
}
