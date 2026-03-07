import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { TrackingService } from './tracking.service';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/tracking',
})
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(TrackingGateway.name);

  constructor(private trackingService: TrackingService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('update_location')
  async handleLocationUpdate(
    @MessageBody() data: { teamId: string; latitude: number; longitude: number },
    @ConnectedSocket() client: Socket,
  ) {
    await this.trackingService.updateLocation(data.teamId, data.latitude, data.longitude);

    // Broadcast to all clients watching this team
    this.server.to(`team:${data.teamId}`).emit('team_location', {
      teamId: data.teamId,
      latitude: data.latitude,
      longitude: data.longitude,
      updatedAt: new Date(),
    });
  }

  @SubscribeMessage('watch_team')
  handleWatchTeam(
    @MessageBody() data: { teamId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`team:${data.teamId}`);
    this.logger.log(`Client ${client.id} watching team ${data.teamId}`);
    return { subscribed: true, teamId: data.teamId };
  }
}
