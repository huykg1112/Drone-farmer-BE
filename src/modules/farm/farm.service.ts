import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farm } from './entities/farm.entity';

@Injectable()
export class FarmService {
  constructor(@InjectRepository(Farm) private farmRepo: Repository<Farm>) {}

  async create(ownerId: string, data: Partial<Farm>): Promise<Farm> {
    return this.farmRepo.save({ ...data, ownerId });
  }

  async findByOwner(ownerId: string): Promise<Farm[]> {
    return this.farmRepo.find({ where: { ownerId }, order: { createdAt: 'DESC' } });
  }

  async findById(id: string, ownerId: string): Promise<Farm> {
    const farm = await this.farmRepo.findOne({ where: { id } });
    if (!farm) throw new NotFoundException('Không tìm thấy farm');
    if (farm.ownerId !== ownerId) throw new ForbiddenException('Không có quyền truy cập');
    return farm;
  }

  async update(id: string, ownerId: string, data: Partial<Farm>): Promise<Farm> {
    const farm = await this.findById(id, ownerId);
    Object.assign(farm, data);
    return this.farmRepo.save(farm);
  }

  async delete(id: string, ownerId: string): Promise<void> {
    const farm = await this.findById(id, ownerId);
    await this.farmRepo.remove(farm);
  }
}
