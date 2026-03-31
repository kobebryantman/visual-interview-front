<template>
  <div class="room-manager">
    <div class="room-card">
      <div class="room-header">
        <h2 class="room-title">视频面试</h2>
      </div>

      <!-- 选项卡 -->
      <div class="tabs">
        <button
          v-if="canCreateRoom"
          :class="['tab-button', { active: activeTab === 'create' }]"
          @click="activeTab = 'create'"
        >
          创建房间
        </button>
        <button
          :class="['tab-button', { active: activeTab === 'join' }]"
          @click="activeTab = 'join'"
        >
          加入房间
        </button>
      </div>

      <!-- 创建面试（成为面试官） -->
      <div v-if="activeTab === 'create'" class="form-section">
        <div class="role-badge">
          <span>您将作为面试官</span>
        </div>
        
        <div class="form-group">
          <label>标题</label>
          <input 
            v-model="createForm.title" 
            type="text" 
            placeholder="dify开发面试会议"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>描述</label>
          <textarea 
            v-model="createForm.description" 
            placeholder="描述面试者信息等"
            class="form-input"
            rows="3"
          ></textarea>
        </div>

        <div class="form-group">
          <div class="checkbox-wrapper">
            <input 
              v-model="createForm.hasPassword" 
              type="checkbox" 
              id="hasPassword"
              class="checkbox-input"
            />
            <label for="hasPassword" class="checkbox-label">
              设置密码（可选）
            </label>
          </div>
          <div class="password-input-wrapper">
            <input 
              v-if="createForm.hasPassword"
              v-model="createForm.password" 
              :type="isPasswordVisible ? 'text' : 'password'" 
              placeholder="输入房间密码"
              class="form-input password-input"
            />
            <button 
              v-if="createForm.hasPassword"
              @click="togglePasswordVisibility"
              class="password-toggle-btn"
              :title="isPasswordVisible ? '隐藏密码' : '显示密码'"
            >
              {{ isPasswordVisible ? '👁️' : '👁️‍🗨️' }}
            </button>
          </div>
        </div>

        <button 
          @click="createRoom" 
          :disabled="loading"
          class="btn btn-primary btn-block"
        >
          {{ loading ? '创建中...' : '创建面试房间' }}
        </button>
        
        <p class="hint">创建后请将房间号分享给面试者</p>
      </div>

      <!-- 加入房间 -->
      <div v-if="activeTab === 'join'" class="form-section">
        <div class="role-badge">
          <span>选择您的角色</span>
        </div>
        
        <div class="form-group">
          <label>房间号</label>
          <input 
            v-model="joinForm.roomId" 
            type="text" 
            placeholder="请输入房间号"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>密码（如有）</label>
          <input 
            v-model="joinForm.password" 
            :type="isJoinPasswordVisible ? 'text' : 'password'" 
            placeholder="请输入房间密码"
            class="form-input password-input"
          />
          <button 
            @click="toggleJoinPasswordVisibility"
            class="password-toggle-btn"
            :title="isJoinPasswordVisible ? '隐藏密码' : '显示密码'"
          >
            {{ isJoinPasswordVisible ? '👁️' : '👁️‍🗨️' }}
          </button>
        </div>
        
        <div class="form-group">
          <label>角色</label>
          <select 
            v-model="joinForm.role" 
            class="form-input"
          >
            <option value="interviewee">面试者</option>
            <option value="interviewer">面试官</option>
          </select>
        </div>

        <button 
          @click="joinRoom" 
          :disabled="joinLoading"
          class="btn btn-primary btn-block"
        >
          {{ joinLoading ? '加入中...' : '加入面试房间' }}
        </button>
        
        <p class="hint">请输入有效的房间号和密码（如需要）</p>
      </div>

      <!-- 结果展示 -->
      <div v-if="result" class="result-box">
        {{ result.message }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { api } from '@/utils/user';
import { useUserStore } from '@/stores/api';

type ParticipantRole = 'interviewer' | 'interviewee';

export interface RoomCreateRequest {
  title?: string;
  description?: string;
  password?: string;
}

export interface RoomDetail {
  id: number;
  room_id: string;
  title?: string;
  description?: string;
  host_id: number;
  host_name?: string;
  host_avatar?: string;
  room_type: 'interview' | 'meeting';
  max_participants: number;
  status: 'waiting' | 'active' | 'ended';
  current_participants: number;
  has_password: boolean;
  created_at: string;
  started_at?: string;
  ended_at?: string;
  screen_sharer_id?: number;
  screen_share_started_at?: string;
  is_screen_sharing: boolean;
  participants: Array<{
    user_id: number;
    username?: string;
    avatar_url?: string;
    role: ParticipantRole;
    is_online: boolean;
    joined_at: string;
    peer_id?: string;
    is_screen_sharing: boolean;
    has_camera: boolean;
    has_microphone: boolean;
  }>;
  is_host: boolean;
  is_interviewer: boolean;
  is_interviewee: boolean;
  my_role?: ParticipantRole;
}

const emit = defineEmits<{
  (e: 'room-joined', room: RoomDetail): void;
}>();

const userStore = useUserStore();

// 企业用户权限：interviewer 和 admin 可以创建会议
const canCreateRoom = computed(() => {
  return ['interviewer', 'admin'].includes(userStore.user?.role || '');
});

// 默认标签页：企业用户默认创建房间，普通用户默认加入房间
const activeTab = ref(canCreateRoom.value ? 'create' : 'join');
const loading = ref(false);
const joinLoading = ref(false);
const result = ref<{ message: string } | null>(null);
const isPasswordVisible = ref(false);
const isJoinPasswordVisible = ref(false);

const togglePasswordVisibility = () => {
  isPasswordVisible.value = !isPasswordVisible.value;
};

const toggleJoinPasswordVisibility = () => {
  isJoinPasswordVisible.value = !isJoinPasswordVisible.value;
};

const createForm = reactive({
  title: '',
  description: '',
  hasPassword: false,
  password: '',
});

const joinForm = reactive({
  roomId: '',
  password: '',
  role: 'interviewee' as ParticipantRole,
});

const showResult = (message: string) => {
  result.value = { message };
  setTimeout(() => {
    result.value = null;
  }, 5000);
};

const createRoom = async () => {
  loading.value = true;
  try {
    const response = await api.post('/room/create', {
      title: createForm.title || undefined,
      description: createForm.description || undefined,
      password: createForm.hasPassword ? createForm.password : undefined,
    });

    if (response.data.success && response.data.data) {
      showResult(`面试房间创建成功！房间号：${response.data.data.room_id}`);
      emit('room-joined', response.data.data as RoomDetail);
    } else {
      showResult(response.data.message || '创建失败');
    }
  } catch (error: any) {
    showResult(error.response?.data?.detail || '创建房间失败');
  } finally {
    loading.value = false;
  }
};

const joinRoom = async () => {
  if (!joinForm.roomId.trim()) {
    showResult('请输入房间号');
    return;
  }

  joinLoading.value = true;
  try {
    const response = await api.post('/room/join', {
      room_id: joinForm.roomId,
      password: joinForm.password || undefined,
      role: joinForm.role
    });

    if (response.data.success && response.data.data) {
      showResult(`成功加入房间！房间号：${response.data.data.room_id}`);
      // Emit event to notify parent component to navigate to interview room
      emit('room-joined', response.data.data as RoomDetail);
    } else {
      showResult(response.data.message || '加入失败');
    }
  } catch (error: any) {
    showResult(error.response?.data?.detail || '加入房间失败');
  } finally {
    joinLoading.value = false;
  }
};
</script>

<style scoped>
.room-manager {
  min-width: 420px;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  overflow: hidden;
}

.room-card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.room-header {
  padding: 24px;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
  background: #fafafa;
}

.room-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}

.tabs {
  display: flex;
  background: #f3f4f6;
  border-bottom: 1px solid #e5e7eb;
}

.tab-button {
  flex: 1;
  padding: 14px 12px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
}

.tab-button.active {
  color: #111827;
  border-bottom-color: #111827;
  background: #ffffff;
}

.tab-button:hover:not(.active) {
  color: #374151;
  background: #f9fafb;
}

.form-section {
  padding: 24px;
}

.role-badge {
  padding: 10px 16px;
  border-radius: 6px;
  background: #f3f4f6;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 20px;
  text-align: center;
  border: 1px solid #e5e7eb;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: #374151;
  font-size: 13px;
}

.form-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
  background: #ffffff;
  box-sizing: border-box;
  color: #111827;
}

.form-input:focus {
  outline: none;
  border-color: #111827;
  box-shadow: 0 0 0 2px rgba(17, 24, 39, 0.08);
}

.form-input::placeholder {
  color: #9ca3af;
}

textarea.form-input {
  resize: vertical;
  min-height: 80px;
}

select.form-input {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 40px;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #111827;
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background: #374151;
}

.btn-block {
  width: 100%;
  margin-top: 4px;
}

.hint {
  margin: 12px 0 0 0;
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
}

.result-box {
  margin: 16px 24px 0;
  padding: 12px 16px;
  border-radius: 6px;
  background: #f0fdf4;
  color: #166534;
  font-size: 13px;
  border: 1px solid #bbf7d0;
}

.result-box.error {
  background: #fef2f2;
  color: #991b1b;
  border-color: #fecaca;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  cursor: pointer;
  user-select: none;
}

.checkbox-input {
  width: 16px;
  height: 16px;
  accent-color: #111827;
  cursor: pointer;
}

.checkbox-label {
  font-size: 13px;
  color: #4b5563;
}

.password-input-wrapper {
  position: relative;
}

.password-input-wrapper .form-input {
  padding-right: 44px;
}

.password-toggle-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px;
  color: #9ca3af;
  transition: color 0.2s;
}

.password-toggle-btn:hover {
  color: #6b7280;
}
</style>
