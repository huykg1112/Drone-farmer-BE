import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { DroneTeam } from './drone-team.entity';
import { User } from '../../auth/entities/user.entity';
import { TeamRole } from './team-role.entity';

@Entity('drone_team_members')
export class DroneTeamMember {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'team_id' })
  teamId: string;

  @ManyToOne(() => DroneTeam, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'team_id' })
  team: DroneTeam;

  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'role_id', type: 'uuid', nullable: true })
  roleId: string;

  @ManyToOne(() => TeamRole, { nullable: true })
  @JoinColumn({ name: 'role_id' })
  role: TeamRole;

  @Column({ name: 'is_leader', default: false })
  isLeader: boolean;
}
