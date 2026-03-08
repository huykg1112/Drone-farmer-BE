import {
  Entity, PrimaryGeneratedColumn, Column,
} from 'typeorm';

@Entity('team_roles')
export class TeamRole {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ name: 'price_per_hectare', type: 'numeric' })
  pricePerHectare: number;
}
