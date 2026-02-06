// src/utils/mediasoupApi.ts
import HttpClient from "./httpBase";

/**
 * Mediasoup API 客户端
 * 专门用于与 TypeScript 后端的 mediasoup 服务通信
 */
export const mediasoupApi = new HttpClient({
  baseURL: "http://localhost:3000/api/mediasoup",
  getToken: () => localStorage.getItem("token"),
});

/**
 * Mediasoup 相关的 API 方法
 */
export const mediasoupService = {
  /**
   * 获取路由器 RTP 能力
   */
  async getRouterRtpCapabilities() {
    try {
      const response = await mediasoupApi.get("/router-rtp-capabilities");
      return response.data.data;
    } catch (error) {
      console.error("Failed to get router RTP capabilities:", error);
      throw error;
    }
  },

  /**
   * 创建传输
   * @param transportType 传输类型
   * @param direction 方向
   * @param roomId 房间 ID
   * @param peerId 对等端 ID
   */
  async createTransport(transportType: 'webRtc' | 'plain', direction: 'send' | 'recv', roomId: string, peerId: string) {
    try {
      const response = await mediasoupApi.post("/create-transport", {
        transportType,
        direction,
        roomId,
        peerId,
      });
      return response.data.data;
    } catch (error) {
      console.error("Failed to create transport:", error);
      throw error;
    }
  },

  /**
   * 连接传输
   * @param transportId 传输 ID
   * @param dtlsParameters DTLS 参数
   */
  async connectTransport(transportId: string, dtlsParameters: any) {
    try {
      const response = await mediasoupApi.post("/connect-transport", {
        transportId,
        dtlsParameters,
      });
      return response.data;
    } catch (error) {
      console.error("Failed to connect transport:", error);
      throw error;
    }
  },

  /**
   * 创建生产者
   * @param transportId 传输 ID
   * @param rtpParameters RTP 参数
   * @param kind 媒体类型
   * @param roomId 房间 ID
   * @param peerId 对等端 ID
   */
  async createProducer(transportId: string, rtpParameters: any, kind: 'audio' | 'video' | 'screen', roomId: string, peerId: string) {
    try {
      console.log('🔍 [DEBUG] Calling backend createProducer API:', { transportId, kind, roomId, peerId });
      const response = await mediasoupApi.post("/create-producer", {
        transportId,
        rtpParameters,
        kind,
        roomId,
        peerId,
      });
      console.log('🔍 [DEBUG] Backend createProducer response:', response);
      console.log('🔍 [DEBUG] Response status:', response.status);
      console.log('🔍 [DEBUG] Response data:', response.data);
      console.log('🔍 [DEBUG] Response data.success:', response.data.success);
      console.log('🔍 [DEBUG] Response data.data:', response.data.data);
      console.log('🔍 [DEBUG] Response data.data.id:', response.data.data?.id);
      
      if (!response.data.success) {
        console.error('❌ [DEBUG] Backend returned error:', response.data.error);
        throw new Error(response.data.error || 'Failed to create producer');
      }
      
      return response.data.data;
    } catch (error) {
      console.error("Failed to create producer:", error);
      console.error("🔍 [DEBUG] Error details:", error);
      throw error;
    }
  },

  /**
   * 创建消费者
   * @param transportId 传输 ID
   * @param producerId 生产者 ID
   * @param rtpCapabilities RTP 能力
   * @param roomId 房间 ID
   * @param peerId 对等端 ID
   * @param kind 媒体类型
   */
  async createConsumer(transportId: string, producerId: string, rtpCapabilities: any, roomId: string, peerId: string, kind: 'audio' | 'video' | 'screen') {
    try {
      const response = await mediasoupApi.post("/create-consumer", {
        transportId,
        producerId,
        rtpCapabilities,
        roomId,
        peerId,
        kind,
      });
      return response.data.data;
    } catch (error) {
      console.error("Failed to create consumer:", error);
      throw error;
    }
  },

  /**
   * 暂停生产者
   * @param producerId 生产者 ID
   */
  async pauseProducer(producerId: string) {
    try {
      const response = await mediasoupApi.post(`/pause-producer/${producerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to pause producer:", error);
      throw error;
    }
  },

  /**
   * 恢复生产者
   * @param producerId 生产者 ID
   */
  async resumeProducer(producerId: string) {
    try {
      const response = await mediasoupApi.post(`/resume-producer/${producerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to resume producer:", error);
      throw error;
    }
  },

  /**
   * 关闭生产者
   * @param producerId 生产者 ID
   */
  async closeProducer(producerId: string) {
    try {
      const response = await mediasoupApi.post(`/close-producer/${producerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to close producer:", error);
      throw error;
    }
  },

  /**
   * 暂停消费者
   * @param consumerId 消费者 ID
   */
  async pauseConsumer(consumerId: string) {
    try {
      const response = await mediasoupApi.post(`/pause-consumer/${consumerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to pause consumer:", error);
      throw error;
    }
  },

  /**
   * 恢复消费者
   * @param consumerId 消费者 ID
   */
  async resumeConsumer(consumerId: string) {
    try {
      const response = await mediasoupApi.post(`/resume-consumer/${consumerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to resume consumer:", error);
      throw error;
    }
  },

  /**
   * 关闭消费者
   * @param consumerId 消费者 ID
   */
  async closeConsumer(consumerId: string) {
    try {
      const response = await mediasoupApi.post(`/close-consumer/${consumerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to close consumer:", error);
      throw error;
    }
  },

  /**
   * 获取房间信息
   * @param roomId 房间 ID
   */
  async getRoomInfo(roomId: string) {
    try {
      const response = await mediasoupApi.get(`/room-info/${roomId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to get room info:", error);
      throw error;
    }
  },

  /**
   * 加入房间
   * @param roomId 房间 ID
   * @param peerId 对等端 ID
   */
  async joinRoom(roomId: string, peerId: string) {
    try {
      const response = await mediasoupApi.post(`/join-room/${roomId}/${peerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to join room:", error);
      throw error;
    }
  },

  /**
   * 离开房间
   * @param roomId 房间 ID
   * @param peerId 对等端 ID
   */
  async leaveRoom(roomId: string, peerId: string) {
    try {
      const response = await mediasoupApi.post(`/leave-room/${roomId}/${peerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to leave room:", error);
      throw error;
    }
  },
};