import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, OneToMany,
} from 'typeorm';
import { DroneTeam } from '../../drone-team/entities/drone-team.entity';
import { FlightScheduleItem } from './flight-schedule-item.entity';

@Entity('flight_schedules')
export class FlightSchedule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'team_id' })
  teamId: string;

  @ManyToOne(() => DroneTeam)
  @JoinColumn({ name: 'team_id' })
  team: DroneTeam;

  @Column({ name: 'schedule_date', type: 'date' })
  scheduleDate: Date;

  @OneToMany(() => FlightScheduleItem, (item) => item.schedule)
  items: FlightScheduleItem[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
