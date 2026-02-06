<template>
  <div class="participants-list">
    <div class="list-header">
      <h3>👥 参与者 ({{ participants.length }})</h3>
    </div>
    
    <div class="list-container">
      <!-- 参与者列表 -->
      <div 
        v-for="participant in participants" 
        :key="participant.user_id"
        :class="['participant-item', { 'online': participant.is_online, 'screen-sharing': participant.is_screen_sharing }]"
      >
        <!-- 头像 -->
        <div class="participant-avatar">
          <img 
            :src="participant.avatar_url || '/default-avatar.png'" 
            alt="avatar" 
            class="user-avatar"
          />
        </div>
        
        <!-- 参与者信息 -->
        <div class="participant-info">
          <div class="participant-name-row">
            <span class="participant-name">{{ participant.username || `用户${participant.user_id}` }}</span>
            <span 
              :class="['participant-role', participant.role]"
              :title="participant.role === 'interviewer' ? '面试官' : '面试者'"
            >
              {{ participant.role === 'interviewer' ? '面试官' : '面试者' }}
            </span>
          </div>
          
          <!-- 状态 -->
          <div class="participant-status-text" :class="{ online: participant.is_online }">
            {{ participant.is_online ? '在线' : '离线' }}
          </div>
        </div>
        
        <!-- 状态图标 -->
        <div class="participant-status">
          <!-- 麦克风状态 -->
          <span 
            :class="['status-icon', 'mic-icon', { 'active': participant.has_microphone }]"
            :title="participant.has_microphone ? '麦克风开启' : '麦克风关闭'"
          >
            {{ participant.has_microphone ? '🔊' : '🔇' }}
          </span>
          
          <!-- 摄像头状态 -->
          <span 
            :class="['status-icon', 'cam-icon', { 'active': participant.has_camera }]"
            :title="participant.has_camera ? '摄像头开启' : '摄像头关闭'"
          >
            {{ participant.has_camera ? '📷' : '📵' }}
          </span>
          
          <!-- 屏幕共享状态 -->
          <span 
            v-if="participant.is_screen_sharing"
            class="status-icon screen-icon"
            title="正在屏幕共享"
          >
            🖥️
          </span>
        </div>
      </div>
      
      <!-- 空状态 -->
      <div v-if="participants.length === 0" class="empty-state">
        <div class="empty-icon">👥</div>
        <p>暂无参与者</p>
        <p class="empty-hint">等待其他参与者加入</p>
      </div>
    </div>
    
    <!-- 房间信息 -->
    <div class="room-info" v-if="currentRoom">
      <div class="room-info-header">
        <h4>📋 房间信息</h4>
      </div>
      <div class="room-info-content">
        <div class="info-item">
          <span class="info-label">房间号:</span>
          <span class="info-value">{{ currentRoom.room_id }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">房间名称:</span>
          <span class="info-value">{{ currentRoom.title || '未命名' }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">主持人:</span>
          <span class="info-value">{{ currentRoom.host_name || `用户${currentRoom.host_id}` }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">当前状态:</span>
          <span :class="['info-value', 'status-badge', currentRoom.status]">
            {{ getStatusText(currentRoom.status) }}
          </span>
        </div>
        <div class="info-item">
          <span class="info-label">我的角色:</span>
          <span :class="['info-value', 'role-badge', currentRoom.my_role]">
            {{ currentRoom.my_role === 'interviewer' ? '面试官' : '面试者' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { RoomDetail, RoomParticipantInfo } from './types';
import { useUserStore
 } from '@/stores/api';

 const userStore = useUserStore();
// Props
interface Props {
  currentRoom: RoomDetail | null;
  participants: RoomParticipantInfo[];
}

const props = withDefaults(defineProps<Props>(), {
  participants: () => []
});

// 方法
const formatTime = (timeString: string): string => {
  const date = new Date(timeString);
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    waiting: '等待中',
    active: '进行中',
    ended: '已结束'
  };
  return statusMap[status] || status;
};
</script>

<style scoped>
.participants-list {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}
.list-header {
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e9ecef;
}

.list-header h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.list-container {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.list-container::-webkit-scrollbar {
  width: 6px;
}

.list-container::-webkit-scrollbar-track {
  background: #f1f3f5;
  border-radius: 3px;
}

.list-container::-webkit-scrollbar-thumb {
  background: #adb5bd;
  border-radius: 3px;
}

.list-container::-webkit-scrollbar-thumb:hover {
  background: #868e96;
}

/* 参与者项 */
.participant-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #ffffff;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.participant-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.participant-item.online {
  border-left: 4px solid #27ae60;
}

.participant-item.screen-sharing {
  background: #e3f2fd;
  border-left: 4px solid #3498db;
}

.participant-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.participant-info {
  flex: 1;
  min-width: 0;
}

.participant-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.participant-name {
  font-size: 13px;
  font-weight: 600;
  color: #333333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.participant-role {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 500;
  text-transform: capitalize;
}

.participant-role.interviewer {
  background: #e3f2fd;
  color: #1976d2;
}

.participant-role.interviewee {
  background: #e8f5e8;
  color: #2e7d32;
}

.participant-status-text {
  font-size: 12px;
  color: #9ca3af;
}

.participant-status-text.online {
  color: #22c55e;
}

.participant-status {
  display: flex;
  gap: 6px;
  align-items: center;
}

.status-icon {
  font-size: 14px;
  opacity: 0.6;
  transition: all 0.3s ease;
  padding: 2px;
  border-radius: 4px;
}

.status-icon:hover {
  opacity: 1;
  background: #f1f3f5;
}

.status-icon.active {
  opacity: 1;
  color: #27ae60;
}

.status-icon.screen-icon {
  opacity: 1;
  color: #3498db;
  animation: pulse 2s infinite;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #868e96;
  animation: fadeIn 0.5s ease;
}

.empty-icon {
  font-size: 32px;
  margin-bottom: 12px;
  animation: pulse 2s infinite;
}

.empty-state p {
  margin: 4px 0;
  font-size: 13px;
}

.empty-hint {
  font-size: 11px;
  opacity: 0.8;
}

/* 房间信息 */
.room-info {
  margin-top: 16px;
  padding: 12px 16px;
  background: #ffffff;
  border-top: 1px solid #e9ecef;
}

.room-info-header {
  margin-bottom: 12px;
}

.room-info-header h4 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #333333;
  display: flex;
  align-items: center;
  gap: 6px;
}

.room-info-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.info-label {
  color: #868e96;
  font-weight: 500;
}

.info-value {
  color: #333333;
  font-weight: 500;
  text-align: right;
  flex: 1;
  margin-left: 8px;
}

.status-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 10px;
}

.status-badge.waiting {
  background: #fff3e0;
  color: #e65100;
}

.status-badge.active {
  background: #e8f5e8;
  color: #2e7d32;
}

.status-badge.ended {
  background: #ffebee;
  color: #c62828;
}

.role-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 10px;
}

.role-badge.interviewer {
  background: #e3f2fd;
  color: #1976d2;
}

.role-badge.interviewee {
  background: #e8f5e8;
  color: #2e7d32;
}

/* 动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .list-header h3 {
    font-size: 13px;
  }
  
  .participant-item {
    padding: 10px;
    gap: 8px;
  }
  
  .participant-avatar {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
  
  .participant-name {
    font-size: 12px;
  }
  
  .participant-joined {
    font-size: 10px;
  }
  
  .info-item {
    font-size: 11px;
  }
}
</style>
