import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Drone } from './entities/drone.entity';
import { DroneModel } from './entities/drone-model.entity';
import { DroneAssignment } from './entities/drone-assignment.entity';
import { DroneMaintenanceLog } from './entities/drone-maintenance-log.entity';

@Injectable()
export class DroneFleetService {
  constructor(
    @InjectRepository(Drone)
    private readonly droneRepo: Repository<Drone>,
    @InjectRepository(DroneModel)
    private readonly droneModelRepo: Repository<DroneModel>,
    @InjectRepository(DroneAssignment)
    private readonly droneAssignmentRepo: Repository<DroneAssignment>,
    @InjectRepository(DroneMaintenanceLog)
    private readonly maintenanceLogRepo: Repository<DroneMaintenanceLog>,
  ) {}

  // ── Drones ──────────────────────────────────────────────────────────────

  async findAllByOwner(ownerId: string) {
    return this.droneRepo.find({
      where: { ownerId },
      relations: ['model'],
    });
  }

  async findOneById(id: string) {
    return this.droneRepo.findOne({
      where: { id },
      relations: ['model'],
    });
  }

  async createDrone(data: Partial<Drone>) {
    const drone = this.droneRepo.create(data);
    return this.droneRepo.save(drone);
  }

  async updateDrone(id: string, data: Partial<Drone>) {
    await this.droneRepo.update(id, data);
    return this.findOneById(id);
  }

  async deleteDrone(id: string) {
    await this.droneRepo.delete(id);
  }

  // ── Drone Models ────────────────────────────────────────────────────────

  async findAllModels() {
    return this.droneModelRepo.find();
  }

  // ── Assignments ─────────────────────────────────────────────────────────

  async assignToTeam(droneId: string, teamId: string) {
    const assignment = this.droneAssignmentRepo.create({ droneId, teamId });
    return this.droneAssignmentRepo.save(assignment);
  }

  async unassign(droneId: string) {
    await this.droneAssignmentRepo.delete({ droneId });
  }

  // ── Maintenance ─────────────────────────────────────────────────────────

  async addMaintenanceLog(data: Partial<DroneMaintenanceLog>) {
    const log = this.maintenanceLogRepo.create(data);
    return this.maintenanceLogRepo.save(log);
  }

  async getMaintenanceLogs(droneId: string) {
    return this.maintenanceLogRepo.find({
      where: { droneId },
      order: { maintenanceDate: 'DESC' },
    });
  }
}
