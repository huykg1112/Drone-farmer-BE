import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserProfile } from './entities/user-profile.entity';
import { UserDevice } from './entities/user-device.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserProfile) private profileRepo: Repository<UserProfile>,
    @InjectRepository(UserDevice) private deviceRepo: Repository<UserDevice>,
  ) {}

  async getProfile(userId: string): Promise<UserProfile> {
    const profile = await this.profileRepo.findOne({ where: { userId } });
    if (!profile) throw new NotFoundException('Không tìm thấy profile');
    return profile;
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
