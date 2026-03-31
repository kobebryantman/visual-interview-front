import { io, Socket } from 'socket.io-client';
import { mediasoupService } from './mediasoupApi';

interface ConnectionOptions {
  roomId: string;
  userId: number;
  peerId: string;
  verifyRoom?: boolean;
  autoJoin?: boolean;
}

export class MediasoupSocketClient {
  private socket: Socket | null = null;
  private currentRoom: string | null = null;
  private currentPeerId: string | null = null;
  private currentUserId: number | null = null;
  private serverUrl: string;

  constructor(serverUrl?: string) {
    this.serverUrl = serverUrl
      || import.meta.env.VITE_MEDIASOUP_URL
      || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
  }

  async connect(options?: ConnectionOptions): Promise<void> {
    return new Promise(async (resolve, reject) => {
      try {
        if (options && options.verifyRoom !== false) {
          // 使用新的 mediasoupService 进行房间验证
          try {
            const roomInfo = await mediasoupService.getRoomInfo(options.roomId);
            console.log('Room info retrieved:', roomInfo);
          } catch (error) {
            console.warn('Failed to get room info, continuing without verification:', error);
          }
        }

        this.socket = io(this.serverUrl, {
          transports: ['websocket'],
          reconnection: true,
          reconnectionAttempts: 5,
          reconnectionDelay: 1000,
        });

        this.socket.on('connect', () => {
          console.log('Connected to Mediasoup WebSocket server');
          
          if (options) {
            this.currentRoom = options.roomId;
            this.currentPeerId = options.peerId;
            this.currentUserId = options.userId;

            const shouldAutoJoin = options.autoJoin !== false;
            if (shouldAutoJoin) {
              this.joinRoom(options.roomId, options.peerId);
            }
          }
          
          resolve();
        });

        this.socket.on('disconnect', () => {
          console.log('Disconnected from Mediasoup WebSocket server');
        });

        this.socket.onAny((event, ...args) => {
          console.debug('[MediasoupSocket] event', event, args);
        });

        this.socket.on('connect_error', (error) => {
          console.error('WebSocket connection error:', error);
          reject(error);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  // 获取 socket 实例（用于外部设置监听器）
  getSocket(): Socket | null {
    return this.socket;
  }

  disconnect(): void {
    if (this.socket) {
      if (this.currentRoom && this.currentPeerId) {
        this.leaveRoom(this.currentRoom, this.currentPeerId);
      }
      
      this.socket.disconnect();
      this.socket = null;
      this.currentRoom = null;
      this.currentPeerId = null;
      this.currentUserId = null;
    }
  }

  joinRoom(roomId: string, peerId: string): void {
    if (!this.socket) {
      throw new Error('Socket not connected. Call connect() first.');
    }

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

  // ==================== Producer 事件 ====================

  notifyProducerCreated(producerId: string, kind: 'audio' | 'video' | 'screen'): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      console.warn('Cannot notify producer created: not in room');
      return;
    }

    this.socket.emit('producer-created', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
      producerId,
      kind,
    });
  }

  notifyProducerClosed(producerId: string): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      return;
    }

    this.socket.emit('producer-closed', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
      producerId,
    });
  }

  // ==================== Consumer 事件 ====================

  notifyConsumerCreated(consumerId: string, producerId: string, kind: 'audio' | 'video' | 'screen'): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      return;
    }

    this.socket.emit('consumer-created', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
      consumerId,
      producerId,
      kind,
    });
  }

  notifyConsumerClosed(consumerId: string): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      return;
    }

    this.socket.emit('consumer-closed', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
      consumerId,
    });
  }

  // ==================== 屏幕共享事件 ====================

  notifyScreenShareStarted(producerId: string): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      return;
    }

    this.socket.emit('screen-share-started', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
      producerId,
    });
  }

  notifyScreenShareStopped(): void {
    if (!this.socket || !this.currentRoom || !this.currentPeerId) {
      return;
    }

    this.socket.emit('screen-share-stopped', {
      roomId: this.currentRoom,
      peerId: this.currentPeerId,
    });
  }

  // ==================== 事件监听 ====================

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
      kind: 'audio' | 'video' | 'screen';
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
      kind: 'audio' | 'video' | 'screen';
    }) => void,
  ): void {
    this.socket?.on('new-consumer', callback);
  }

  onConsumerClosed(
    callback: (data: { roomId: string; peerId: string; consumerId: string; producerId: string }) => void,
  ): void {
    this.socket?.on('consumer-closed', callback);
  }

  // 屏幕共享事件监听
  onScreenShareStarted(
    callback: (data: { roomId: string; peerId: string; producerId: string }) => void
  ): void {
    this.socket?.on('screen-share-started', callback);
  }

  onScreenShareStopped(
    callback: (data: { roomId: string; peerId: string }) => void
  ): void {
    this.socket?.on('screen-share-stopped', callback);
  }

  off(event: string): void {
    this.socket?.off(event);
  }

  // ==================== 日志事件 ====================

  onServerLog(callback: (data: { message: string; type: 'info' | 'success' | 'error' | 'warn'; time: string }) => void): void {
    this.socket?.on('server-log', callback);
  }

  // ==================== 房间信息事件 ====================

  onRoomInfo(callback: (data: { 
    roomId: string; 
    peers: string[]; 
    producers: Array<{ producerId: string; kind: 'audio' | 'video' | 'screen'; peerId: string }>;
  }) => void): void {
    this.socket?.on('room-info', callback);
  }

  // ==================== 状态查询 ====================

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  getCurrentRoom(): string | null {
    return this.currentRoom;
  }

  getCurrentPeerId(): string | null {
    return this.currentPeerId;
  }

  getCurrentUserId(): number | null {
    return this.currentUserId;
  }
}

export default MediasoupSocketClient;
