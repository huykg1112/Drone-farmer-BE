import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Drone } from './drone.entity';
import { DroneTeam } from '../../drone-team/entities/drone-team.entity';

@Entity('drone_assignments')
export class DroneAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'drone_id' })
  droneId: string;

  @ManyToOne(() => Drone, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'drone_id' })
  drone: Drone;

  @Column({ name: 'team_id' })
  teamId: string;

  @ManyToOne(() => DroneTeam, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'team_id' })
  team: DroneTeam;
}
