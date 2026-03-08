import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany,
} from 'typeorm';
import { FlightSchedule } from './flight-schedule.entity';
import { ScheduleRoutePoint } from './schedule-route-point.entity';

@Entity('schedule_routes')
export class ScheduleRoute {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'schedule_id' })
  scheduleId: string;

  @ManyToOne(() => FlightSchedule, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'schedule_id' })
  schedule: FlightSchedule;

  @Column({ name: 'total_distance', type: 'numeric' })
  totalDistance: number;

  @OneToMany(() => ScheduleRoutePoint, (point) => point.route)
  points: ScheduleRoutePoint[];
}
