import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn,
} from 'typeorm';
import { DroneOwner } from '../../drone-team/entities/drone-owner.entity';
import { DroneModel } from './drone-model.entity';

@Entity('drones')
export class Drone {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'owner_id' })
  ownerId: string;

  @ManyToOne(() => DroneOwner, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'owner_id' })
  owner: DroneOwner;

  @Column({ name: 'model_id' })
  modelId: string;

  @ManyToOne(() => DroneModel)
  @JoinColumn({ name: 'model_id' })
  model: DroneModel;

  @Column({ name: 'serial_number' })
  serialNumber: string;

  @Column({ default: 'idle' })
  status: string; // idle | active | maintenance

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
