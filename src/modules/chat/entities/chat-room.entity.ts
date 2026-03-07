import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
} from 'typeorm';

@Entity('chat_rooms')
export class ChatRoom {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: 'direct' })
  type: string; // direct | group

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
