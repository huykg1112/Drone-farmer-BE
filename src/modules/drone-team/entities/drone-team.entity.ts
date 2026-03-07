import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn,
} from 'typeorm';
import { DroneOwner } from './drone-owner.entity';

@Entity('drone_teams')
export class DroneTeam {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'owner_id' })
  ownerId: string;

  @ManyToOne(() => DroneOwner, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'owner_id' })
  owner: DroneOwner;

  @Column()
  name: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
