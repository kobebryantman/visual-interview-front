import { api } from '@/utils/user';
import type {
  RoomCreateRequest,
  RoomJoinRequest,
  RoomDetail,
  ScreenShareRequest,
  MediaStatusUpdateRequest,
  ApiResponse
} from './types';

class RoomService {
  /**
   * 创建面试房间
   * @param request 创建房间请求参数
   * @returns 房间详情
   */
  async createRoom(request: RoomCreateRequest): Promise<RoomDetail> {
    try {
      const response = await api.post<ApiResponse<RoomDetail>>('/room/create', request);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.message || '创建房间失败');
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '创建房间失败');
    }
  }

  /**
   * 加入面试房间
   * @param request 加入房间请求参数
   * @returns 房间详情
   */
  async joinRoom(request: RoomJoinRequest): Promise<RoomDetail> {
    try {
      const response = await api.post<ApiResponse<RoomDetail>>('/room/join', request);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.message || '加入房间失败');
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '加入房间失败');
    }
  }

  /**
   * 离开面试房间
   * @param roomId 房间号
   */
  async leaveRoom(roomId: string): Promise<void> {
    try {
      const response = await api.post<ApiResponse>('/room/leave', { room_id: roomId });
      if (!response.data.success) {
        throw new Error(response.data.message || '离开房间失败');
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '离开房间失败');
    }
  }

  /**
   * 结束面试房间
   * @param roomId 房间号
   */
  async endRoom(roomId: string): Promise<void> {
    try {
      const response = await api.delete<ApiResponse>(`/room/${roomId}`);
      if (!response.data.success) {
        throw new Error(response.data.message || '结束房间失败');
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '结束房间失败');
    }
  }

  /**
   * 获取房间信息
   * @param roomId 房间号
   * @returns 房间详情
   */
  async getRoomInfo(roomId: string): Promise<RoomDetail> {
    try {
      const response = await api.get<ApiResponse<RoomDetail>>(`/room/${roomId}`);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.message || '获取房间信息失败');
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '获取房间信息失败');
    }
  }

  /**
   * 更新媒体状态
   * @param roomId 房间号
   * @param status 媒体状态
   */
  async updateMediaStatus(roomId: string, status: MediaStatusUpdateRequest): Promise<void> {
    try {
      await api.post<ApiResponse>(`/room/${roomId}/update-media-status`, null, {
        params: status
      });
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '更新媒体状态失败');
    }
  }

  /**
   * 控制屏幕共享
   * @param roomId 房间号
   * @param request 屏幕共享请求参数
   */
  async screenShare(roomId: string, request: ScreenShareRequest): Promise<void> {
    try {
      await api.post<ApiResponse>(`/room/${roomId}/screen-share`, request);
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || '屏幕共享操作失败');
    }
  }

  /**
   * 验证房间密码
   * @param roomId 房间号
   * @param password 密码
   * @returns 验证结果
   */
  async verifyRoomPassword(roomId: string, password: string): Promise<boolean> {
    try {
      const response = await api.post<ApiResponse>(`/room/${roomId}/verify`, { password });
      return response.data.success;
    } catch (error) {
      return false;
    }
  }

  /**
   * 获取房间列表
   * @param status 房间状态筛选
   * @returns 房间列表
   */
  async getRoomList(status?: 'waiting' | 'active'): Promise<RoomDetail[]> {
    try {
      const response = await api.get<ApiResponse<RoomDetail[]>>('/room/list', {
        params: { status }
      });
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      return [];
    }
  }
}

// 导出单例实例
export const roomService = new RoomService();
