import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Drone } from './drone.entity';

@Entity('drone_maintenance_logs')
export class DroneMaintenanceLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'drone_id' })
  droneId: string;

  @ManyToOne(() => Drone, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'drone_id' })
  drone: Drone;

  @Column({ type: 'text' })
  description: string;

  @Column({ name: 'maintenance_date', type: 'date' })
  maintenanceDate: Date;
}
