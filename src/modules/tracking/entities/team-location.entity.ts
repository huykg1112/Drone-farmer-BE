import {
  Entity, PrimaryColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { DroneTeam } from '../../drone-team/entities/drone-team.entity';

@Entity('team_locations')
export class TeamLocation {
  @PrimaryColumn({ name: 'team_id' })
  teamId: string;

  @ManyToOne(() => DroneTeam)
  @JoinColumn({ name: 'team_id' })
  team: DroneTeam;

  @Column({ type: 'numeric' })
  latitude: number;

  @Column({ type: 'numeric' })
  longitude: number;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
