import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ChatRoom } from './entities/chat-room.entity';
import { Message } from './entities/message.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatRoom) private roomRepo: Repository<ChatRoom>,
    @InjectRepository(Message) private messageRepo: Repository<Message>,
    private eventEmitter: EventEmitter2,
  ) {}

  async createRoom(type: 'direct' | 'group' = 'direct'): Promise<ChatRoom> {
    return this.roomRepo.save({ type });
  }

  async getRoomMessages(roomId: string, limit = 50, offset = 0): Promise<Message[]> {
    return this.messageRepo.find({
      where: { roomId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });
  }

  async saveMessage(roomId: string, senderId: string, content: string): Promise<Message> {
    const msg = await this.messageRepo.save({ roomId, senderId, content });
    this.eventEmitter.emit('chat.message.sent', {
      messageId: msg.id,
      roomId,
      senderId,
    });
    return msg;
  }
}
