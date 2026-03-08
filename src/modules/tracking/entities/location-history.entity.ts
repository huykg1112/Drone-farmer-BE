import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn,
} from 'typeorm';
import { DroneTeam } from '../../drone-team/entities/drone-team.entity';

@Entity('location_history')
export class LocationHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'team_id' })
  teamId: string;

  @ManyToOne(() => DroneTeam, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'team_id' })
  team: DroneTeam;

  @Column({ type: 'numeric' })
  latitude: number;

  @Column({ type: 'numeric' })
  longitude: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
