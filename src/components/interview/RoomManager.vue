<template>
  <div class="room-manager">
    <div class="room-card">
      <div class="room-header">
        <h2 class="room-title">视频面试</h2>
      </div>

      <!-- 选项卡 -->
      <div class="tabs">
        <button 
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
import { ref, reactive } from 'vue';
import { api } from '@/utils/user';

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

const activeTab = ref('create'); // 'create' or 'join'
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
  min-width: 400px;
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
}

.room-card {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

.room-header {
  background: #f8f8f8;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.room-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  text-align: center;
}

.tabs {
  display: flex;
  border-bottom: 1px solid #e0e0e0;
  background: #f8f8f8;
}

.tab-button {
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #666666;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
}

.tab-button.active {
  color: #333333;
  border-bottom: 2px solid #333333;
  background: white;
}

.tab-button:hover:not(.active) {
  color: #333333;
  background: #f0f0f0;
}

.form-section {
  padding: 24px;
}

.role-badge {
  padding: 10px 16px;
  border-radius: 6px;
  background: #f0f0f0;
  color: #666666;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 20px;
  border: 1px solid #e0e0e0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333333;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-input {
  width: 90%;
  padding: 12px 16px;
  border: 1px solid #d0d0d0;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s ease;
  background: #ffffff;
}

.form-input:focus {
  outline: none;
  border-color: #333333;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
}

.form-input::placeholder {
  color: #999999;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: #333333;
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background: #1a1a1a;
}

.btn-block {
  width: 100%;
}

.hint {
  margin: 16px 0 0 0;
  font-size: 12px;
  color: #999999;
  text-align: center;
  line-height: 1.4;
}

.result-box {
  margin: 0 20px 20px;
  padding: 12px 16px;
  border-radius: 4px;
  background: #f8f8f8;
  color: #333333;
  font-size: 13px;
  border: 1px solid #e0e0e0;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: #333333;
  cursor: pointer;
}

.checkbox-label {
  font-size: 14px;
  color: #666666;
  cursor: pointer;
  user-select: none;
}

.password-input {
  margin-top: 10px;
  transition: all 0.3s ease;
}

.password-input-wrapper {
  position: relative;
  margin-top: 10px;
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
  transition: all 0.3s ease;
  opacity: 0.6;
}

.password-toggle-btn:hover {
  opacity: 1;
  transform: translateY(-50%) scale(1.1);
}

.password-toggle-btn:active {
  transform: translateY(-50%) scale(0.95);
}

/* 密码可见性切换的平滑过渡 */
.password-input {
  transition: all 0.3s ease;
}

/* 复选框切换的平滑过渡 */
.checkbox-input {
  transition: all 0.3s ease;
}

.checkbox-input:checked {
  transform: scale(1.1);
}
</style>
