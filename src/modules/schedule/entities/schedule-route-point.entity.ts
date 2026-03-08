import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { ScheduleRoute } from './schedule-route.entity';

@Entity('schedule_route_points')
export class ScheduleRoutePoint {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'route_id' })
  routeId: string;

  @ManyToOne(() => ScheduleRoute, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'route_id' })
  route: ScheduleRoute;

  @Column({ type: 'numeric' })
  latitude: number;

  @Column({ type: 'numeric' })
  longitude: number;

  @Column({ type: 'int' })
  sequence: number;
}
