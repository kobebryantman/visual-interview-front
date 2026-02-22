<template>
  <div class="interview-dashboard">
    <!-- 页面头部 -->
    <header class="dashboard-header">
      <div class="header-left">
        <h1 class="page-title">面试官工作台</h1>
        <span class="role-badge">切换视图: INTERVIEWER</span>
        <p class="page-subtitle">统一管理面试进度、日程安排及评价记录</p>
      </div>
      <div class="header-right">
        <div class="join-room-box">
          <span class="hash">#</span>
          <input 
            v-model="joinRoomId" 
            type="text" 
            placeholder="输入会议号..."
            class="room-input"
            maxlength="10"
            @keyup.enter="joinRoom"
          />
          <button @click="joinRoom" class="btn-join">
            <span class="icon">→</span>
            加入房间
          </button>
        </div>
      </div>
    </header>

    <div class="dashboard-content">
      <!-- 左侧：日程和记录 -->
      <div class="content-left">
        <!-- 即将开始的会议 -->
        <section class="section upcoming">
          <div class="section-header">
            <div class="section-title-row">
              <span class="icon">⏳</span>
              <h2>即将开始的会议</h2>
            </div>
            <button @click="goToSchedule" class="btn-add">
              <span>+</span> 预约新面试
            </button>
          </div>

          <div class="meeting-list">
            <div 
              v-for="meeting in upcomingMeetings" 
              :key="meeting.id"
              class="meeting-card"
            >
              <div class="meeting-time">
                <span class="time">{{ formatTime(meeting.startTime) }}</span>
              </div>
              <div class="meeting-info">
                <div class="meeting-title">
                  <span class="candidate">{{ meeting.candidateName }}</span>
                  <span class="divider">/</span>
                  <span class="position">{{ meeting.position }}</span>
                </div>
                <div class="meeting-meta">
                  <span class="room-id">会议 ID: {{ meeting.roomId }}</span>
                </div>
              </div>
              <div class="meeting-actions">
                <button 
                  v-if="meeting.status === 'scheduled'"
                  @click="editMeeting(meeting)"
                  class="btn-edit"
                >
                  <span class="icon">✎</span>
                  修改信息
                </button>
                <button 
                  @click="enterRoom(meeting)"
                  :class="['btn-enter', meeting.status]"
                >
                  {{ meeting.status === 'ongoing' ? '进入房间' : '准备中' }}
                </button>
              </div>
            </div>

            <div v-if="upcomingMeetings.length === 0" class="empty-state">
              <p>暂无即将开始的面试</p>
              <button @click="goToSchedule" class="btn-link">立即预约</button>
            </div>
          </div>
        </section>

        <!-- 历史记录与评价 -->
        <section class="section history">
          <div class="section-header">
            <div class="section-title-row">
              <h2>历史记录与评价</h2>
            </div>
          </div>

          <div class="record-grid">
            <RecordCard 
              v-for="record in interviewRecords" 
              :key="record.id"
              :record="record"
              :view-role="userRole"
            />
            
            <!-- 添加新面试卡片 -->
            <div class="add-card" @click="goToSchedule">
              <div class="add-icon">+</div>
              <span>安排新面试</span>
            </div>
          </div>
        </section>
      </div>

      <!-- 右侧：统计和快捷操作 -->
      <div class="content-right">
        <!-- 效率概览 -->
        <section class="stats-section">
          <h3 class="stats-title">效率概览</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-label">待筛选</span>
              <span class="stat-value blue">{{ stats.pendingCount }}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">面试通过率</span>
              <span class="stat-value green">{{ stats.passRate }}%</span>
            </div>
          </div>
        </section>

        <!-- 快速发起 -->
        <section class="quick-start">
          <div class="quick-start-content">
            <h3>快速发起</h3>
            <p>跳过预定，立即创建或加入面试房间。</p>
            <button @click="goToRoomManager" class="btn-quick">
              快速发起
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import RecordCard from '@/components/interview/RecordCard.vue';
import type { Meeting, InterviewRecord, ParticipantRole, MeetingStatus, InterviewStats } from './types';
import { api } from '@/utils/user';

const router = useRouter();
const userRole = ref<ParticipantRole>('interviewer');
const joinRoomId = ref('');
const editingMeeting = ref<Meeting | null>(null);
const editingRecord = ref<InterviewRecord | null>(null);

// 真实数据
const upcomingMeetings = ref<Meeting[]>([]);
const interviewRecords = ref<InterviewRecord[]>([]);
const stats = ref<InterviewStats>({
  pendingCount: 0,
  passRate: 0,
  totalInterviews: 0
});

const formatTime = (timeStr: string) => {
  if (!timeStr) return '';
  const date = new Date(timeStr);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
};

const fetchDashboardData = async () => {
  try {
    // 1. 获取面试日程
    const scheduleRes = await api.get('/visual-interview/schedule/list');
    if (scheduleRes.data) {
      upcomingMeetings.value = scheduleRes.data.map((item: any) => ({
        id: item.id,
        roomId: item.room_id,
        candidateName: item.candidate_name,
        position: item.position,
        startTime: item.start_time,
        status: item.status,
        duration: 60, // 默认或从后端获取
        // 其他字段...
      }));
    }

    // 2. 获取历史记录
    const historyRes = await api.get('/visual-interview/history/list');
    if (historyRes.data) {
      interviewRecords.value = historyRes.data.map((item: any) => ({
        id: item.id,
        candidateName: item.candidate_name || 'Unknown Candidate',
        interviewerName: item.interviewer_name || 'AI Interviewer',
        position: item.position,
        score: item.totalScore || item.score || 0,
        tags: item.tags || [],
        summary: item.feedback || item.summary || '',
        date: item.date,
        result: item.result,
        dimensions: item.fieldScores,
      }));
    }

    // 3. 获取统计数据
    const statsRes = await api.get('/visual-interview/stats');
    if (statsRes.data) {
      stats.value = {
        pendingCount: statsRes.data.pending_count,
        passRate: statsRes.data.pass_rate,
        totalInterviews: statsRes.data.total_interviews
      };
    }
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
  }
};

const joinRoom = () => {
  if (!joinRoomId.value.trim()) return;
  router.push(`/interview/room/${joinRoomId.value.trim()}`);
};

const closeScheduleModal = () => {
  editingMeeting.value = null;
};

const goToSchedule = () => {
  router.push('/interview/schedule');
};

const editMeeting = (meeting: Meeting) => {
  editingMeeting.value = meeting;
  router.push('/interview/schedule');
};

const enterRoom = (meeting: Meeting) => {
  router.push(`/interview/room/${meeting.roomId}`);
};

const quickStartMeeting = () => {
  // 生成临时房间号
  const tempRoomId = Math.random().toString(36).substring(2, 11).toUpperCase();
  router.push(`/interview/room/${tempRoomId}?mode=quick`);
};

const goToRoomManager = () => {
  router.push('/interview/room-manager');
};

onMounted(() => {
  // 从用户信息判断角色
  const userStr = localStorage.getItem('user');
  if (userStr) {
    const user = JSON.parse(userStr);
    // 根据用户类型判断角色
    userRole.value = user.role === 'interviewer' ? 'interviewer' : 'interviewee';
  }
  
  fetchDashboardData();
});
</script>

<style scoped>
.interview-dashboard {
  width: 100%;
  margin: 0;
  padding: 16px 20px;
  box-sizing: border-box;
}

/* 头部 */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.role-badge {
  font-size: 11px;
  font-weight: 500;
  color: #71717a;
  background: #f4f4f5;
  padding: 2px 8px;
  border-radius: 4px;
  letter-spacing: 0.5px;
  width: fit-content;
}

.page-subtitle {
  font-size: 14px;
  color: #71717a;
  margin: 4px 0 0 0;
}

/* 加入房间 */
.join-room-box {
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  padding: 4px;
  gap: 4px;
}

.hash {
  color: #a1a1aa;
  padding: 0 8px;
  font-size: 14px;
}

.room-input {
  border: none;
  outline: none;
  font-size: 14px;
  width: 140px;
  padding: 8px 4px;
  color: #18181b;
}

.room-input::placeholder {
  color: #a1a1aa;
}

.btn-join {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #475569;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 1px 2px rgba(71, 85, 105, 0.2);
}

.btn-join:hover {
  background: #334155;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(71, 85, 105, 0.3);
}

.btn-join .icon {
  font-size: 12px;
}

/* 内容区 */
.dashboard-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

/* 区块通用样式 */
.section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid #f4f4f5;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title-row h2 {
  font-size: 14px;
  font-weight: 500;
  color: #71717a;
  margin: 0;
}

.section-title-row .icon {
  color: #a1a1aa;
}

.btn-add {
  display: flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  color: #18181b;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 6px;
  transition: background 0.2s;
}

.btn-add:hover {
  background: #f4f4f5;
}

/* 会议列表 */
.meeting-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.meeting-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: #fafafa;
  border-radius: 12px;
  border: 1px solid #f4f4f5;
}

.meeting-time {
  min-width: 60px;
}

.meeting-time .time {
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
}

.meeting-info {
  flex: 1;
}

.meeting-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.meeting-title .candidate {
  font-size: 15px;
  font-weight: 600;
  color: #18181b;
}

.meeting-title .divider {
  color: #d4d4d8;
}

.meeting-title .position {
  font-size: 13px;
  color: #71717a;
}

.meeting-meta {
  font-size: 12px;
  color: #a1a1aa;
}

.meeting-meta .room-id {
  font-family: 'JetBrains Mono', monospace;
}

.meeting-actions {
  display: flex;
  gap: 8px;
}

.btn-edit {
  display: flex;
  align-items: center;
  gap: 4px;
  background: white;
  border: 1px solid #e4e4e7;
  color: #71717a;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit:hover {
  border-color: #d4d4d8;
  color: #18181b;
}

.btn-enter {
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-enter.scheduled {
  background: #475569;
  color: white;
  box-shadow: 0 1px 2px rgba(71, 85, 105, 0.2);
}

.btn-enter.scheduled:hover {
  background: #334155;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(71, 85, 105, 0.3);
}

.btn-enter.ongoing {
  background: #64748b;
  color: white;
}

.btn-enter.ongoing:hover {
  background: #475569;
}

/* 历史记录 */
.record-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.add-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px;
  border: 2px dashed #e4e4e7;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  min-height: 160px;
}

.add-card:hover {
  border-color: #18181b;
  background: #fafafa;
}

.add-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #f4f4f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #71717a;
}

.add-card span {
  font-size: 14px;
  color: #71717a;
}

/* 右侧统计 */
.stats-section {
  margin-bottom: 20px;
}

.stats-title {
  font-size: 12px;
  font-weight: 500;
  color: #a1a1aa;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stat-card {
  background: white;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #f4f4f5;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  font-size: 12px;
  color: #71717a;
}

.stat-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 28px;
  font-weight: 600;
}

.stat-value.blue {
  color: #475569;
}

.stat-value.green {
  color: #64748b;
}

/* 快速发起 */
.quick-start {
  background: #18181b;
  border-radius: 16px;
  padding: 24px;
  color: white;
}

.quick-start-content h3 {
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 8px 0;
}

.quick-start-content p {
  font-size: 13px;
  color: #a1a1aa;
  margin: 0 0 20px 0;
  line-height: 1.5;
}

.btn-quick {
  width: 100%;
  padding: 12px;
  background: white;
  color: #18181b;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-quick:hover {
  background: #f4f4f5;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 40px;
  color: #a1a1aa;
}

.empty-state p {
  margin: 0 0 12px 0;
}

.btn-link {
  background: none;
  border: none;
  color: #18181b;
  font-weight: 500;
  cursor: pointer;
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
  
  .dashboard-header {
    flex-direction: column;
    gap: 16px;
  }
  
  .header-right {
    width: 100%;
  }
  
  .join-room-box {
    width: 100%;
  }
  
  .room-input {
    flex: 1;
  }
}
</style>
