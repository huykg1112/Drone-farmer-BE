import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity('farms')
export class Farm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'owner_id' })
  ownerId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @Column()
  name: string;

  @Column({ name: 'farm_type', nullable: true })
  farmType: string; // rice | vegetable | fruit | other

  @Column({ name: 'area_hectare', type: 'numeric', nullable: true })
  areaHectare: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
