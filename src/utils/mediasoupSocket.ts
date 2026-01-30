import { io, Socket } from 'socket.io-client';

interface MediasoupSocketEvents {
  'user-joined': (data: { roomId: string; peerId: string }) => void;
  'user-left': (data: { roomId: string; peerId: string }) => void;
  'new-producer': (data: {
    roomId: string;
    peerId: string;
    producerId: string;
    kind: 'audio' | 'video';
  }) => void;
  'producer-closed': (data: {
    roomId: string;
    peerId: string;
    producerId: string;
  }) => void;
  'new-consumer': (data: {
    roomId: string;
    peerId: string;
    consumerId: string;
    producerId: string;
    kind: 'audio' | 'video';
  }) => void;
  'consumer-closed': (data: {
    roomId: string;
    peerId: string;
    consumerId: string;
  }) => void;
}

export class MediasoupSocketClient {
  private socket: Socket | null = null;
  private currentRoom: string | null = null;
  private currentPeerId: string | null = null;

  constructor(private serverUrl: string = 'http://localhost:3000') {}

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.socket = io(this.serverUrl, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      this.socket.on('connect', () => {
        console.log('Connected to Mediasoup WebSocket server');
        resolve();
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from Mediasoup WebSocket server');
      });

      this.socket.on('connect_error', (error) => {
        console.error('WebSocket connection error:', error);
        reject(error);
      });
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.currentRoom = null;
      this.currentPeerId = null;
    }
  }

  joinRoom(roomId: string, peerId: string): void {
    if (!this.socket) {
      throw new Error('Socket not connected. Call connect() first.');
    }

    this.currentRoom = roomId;
    this.currentPeerId = peerId;

    this.socket.emit('join-room', { roomId, peerId });
    console.log(`Joined room ${roomId} as peer ${peerId}`);
  }

  leaveRoom(roomId: string, peerId: string): void {
    if (!this.socket) {
      throw new Error('Socket not connected.');
    }

    this.socket.emit('leave-room', { roomId, peerId });
    console.log(`Left room ${roomId} as peer ${peerId}`);

    this.currentRoom = null;
    this.currentPeerId = null;
  }

  onUserJoined(callback: (data: { roomId: string; peerId: string }) => void): void {
    this.socket?.on('user-joined', callback);
  }

  onUserLeft(callback: (data: { roomId: string; peerId: string }) => void): void {
    this.socket?.on('user-left', callback);
  }

  onNewProducer(
    callback: (data: {
      roomId: string;
      peerId: string;
      producerId: string;
      kind: 'audio' | 'video';
    }) => void,
  ): void {
    this.socket?.on('new-producer', callback);
  }

  onProducerClosed(
    callback: (data: { roomId: string; peerId: string; producerId: string }) => void,
  ): void {
    this.socket?.on('producer-closed', callback);
  }

  onNewConsumer(
    callback: (data: {
      roomId: string;
      peerId: string;
      consumerId: string;
      producerId: string;
      kind: 'audio' | 'video';
    }) => void,
  ): void {
    this.socket?.on('new-consumer', callback);
  }

  onConsumerClosed(
    callback: (data: { roomId: string; peerId: string; consumerId: string }) => void,
  ): void {
    this.socket?.on('consumer-closed', callback);
  }

  off(event: string): void {
    this.socket?.off(event);
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  getCurrentRoom(): string | null {
    return this.currentRoom;
  }

  getCurrentPeerId(): string | null {
    return this.currentPeerId;
  }
}

export default MediasoupSocketClient;
