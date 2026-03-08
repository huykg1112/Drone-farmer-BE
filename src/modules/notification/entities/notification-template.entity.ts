import {
  Entity, PrimaryGeneratedColumn, Column,
} from 'typeorm';

@Entity('notification_templates')
export class NotificationTemplate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  title: string;

  @Column({ type: 'text' })
  body: string;
}
