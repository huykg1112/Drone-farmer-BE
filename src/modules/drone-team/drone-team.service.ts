import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DroneOwner } from './entities/drone-owner.entity';
import { DroneTeam } from './entities/drone-team.entity';
import { DroneTeamMember } from './entities/drone-team-member.entity';

@Injectable()
export class DroneTeamService {
  constructor(
    @InjectRepository(DroneOwner) private ownerRepo: Repository<DroneOwner>,
    @InjectRepository(DroneTeam) private teamRepo: Repository<DroneTeam>,
    @InjectRepository(DroneTeamMember) private memberRepo: Repository<DroneTeamMember>,
    private eventEmitter: EventEmitter2,
  ) {}

  // ── Drone Owner ────────────────────────────────────────────────────────
  async registerOwner(userId: string, companyName: string): Promise<DroneOwner> {
    const owner = await this.ownerRepo.save({ userId, companyName, approved: false });
    return owner;
  }

  async findOwnerByUserId(userId: string): Promise<DroneOwner | null> {
    return this.ownerRepo.findOne({ where: { userId } });
  }

  // ── Teams ──────────────────────────────────────────────────────────────
  async createTeam(ownerId: string, name: string): Promise<DroneTeam> {
    const team = await this.teamRepo.save({ ownerId, name });
    this.eventEmitter.emit('drone-team.created', { teamId: team.id, ownerId });
    return team;
  }

  async getTeams(ownerId: string): Promise<DroneTeam[]> {
    return this.teamRepo.find({ where: { ownerId } });
  }

  async getTeamById(id: string): Promise<DroneTeam> {
    const team = await this.teamRepo.findOne({ where: { id } });
    if (!team) throw new NotFoundException('Không tìm thấy team');
    return team;
  }

  // ── Members ───────────────────────────────────────────────────────────
  async addMember(teamId: string, userId: string, roleId: string, isLeader = false): Promise<DroneTeamMember> {
    const member = await this.memberRepo.save({ teamId, userId, roleId, isLeader });
    this.eventEmitter.emit('drone-team.member.added', { teamId, userId });
    return member;
  }

  async removeMember(teamId: string, userId: string): Promise<void> {
    await this.memberRepo.delete({ teamId, userId });
    this.eventEmitter.emit('drone-team.member.removed', { teamId, userId });
  }

  async getMembers(teamId: string): Promise<DroneTeamMember[]> {
    return this.memberRepo.find({ where: { teamId }, relations: ['user'] });
  }
}
