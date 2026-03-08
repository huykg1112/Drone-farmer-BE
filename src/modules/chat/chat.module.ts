import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';
import { ChatRoom } from './entities/chat-room.entity';
import { Message } from './entities/message.entity';
import { ChatRoomMember } from './entities/chat-room-member.entity';
import { MessageRead } from './entities/message-read.entity';
import { Call } from './entities/call.entity';
import { CallParticipant } from './entities/call-participant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ChatRoom, Message, ChatRoomMember, MessageRead, Call, CallParticipant])],
  providers: [ChatGateway, ChatService],
  exports: [ChatService],
})
export class ChatModule {}
