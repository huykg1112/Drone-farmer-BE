import {
  Entity, PrimaryGeneratedColumn, Column,
} from 'typeorm';

@Entity('drone_models')
export class DroneModel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  manufacturer: string;

  @Column({ name: 'max_area_per_hour', type: 'numeric' })
  maxAreaPerHour: number;
}
