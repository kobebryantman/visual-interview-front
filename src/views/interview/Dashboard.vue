<template>
  <div class="interview-dashboard">
    <!-- 评价弹窗 -->
    <ReviewModal
      v-if="showReviewModal"
      :record="reviewModalData"
      :view-role="userRole"
      :default-score="75"
      :initial-mode="'quick'"
      @close="closeReviewModal"
      @submit="handleReviewSubmit"
      @skip="handleReviewSkip"
    />

    <!-- 页面头部 -->
    <header class="dashboard-header">
      <div class="header-left">
        <h1 class="page-title">{{ canCreateMeeting ? '面试官工作台' : '我的面试' }}</h1>
        <span v-if="!canCreateMeeting" class="role-badge">求职者</span>
        <p class="page-subtitle">{{ canCreateMeeting ? '统一管理面试进度、日程安排及评价记录' : '查看您的面试安排和历史记录' }}</p>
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

    <!-- 招聘广告轮播 -->
    <div class="recruitment-carousel">
      <div class="carousel-track" :style="{ transform: `translateX(-${currentAdIndex * 100}%)` }">
        <div v-for="(ad, index) in recruitmentAds" :key="index" class="carousel-slide">
          <div class="ad-content">
            <div class="ad-left">
              <div class="ad-company">{{ ad.company }}</div>
              <div class="ad-position">{{ ad.position }}</div>
              <div class="ad-tags">
                <span v-for="(tag, i) in ad.tags" :key="i" class="ad-tag">{{ tag }}</span>
              </div>
              <div class="ad-salary">{{ ad.salary }}</div>
            </div>
            <div class="ad-right">
              <div class="ad-logo">{{ ad.company.charAt(0) }}</div>
              <button class="ad-btn" @click="handleAdClick(ad)">查看详情</button>
            </div>
          </div>
          <div class="ad-bg" :style="{ background: ad.gradient }"></div>
        </div>
      </div>
      <div class="carousel-dots">
        <button
          v-for="(_, index) in recruitmentAds"
          :key="index"
          :class="['dot', { active: currentAdIndex === index }]"
          @click="currentAdIndex = index"
        ></button>
      </div>
    </div>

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
            <button v-if="canCreateMeeting" @click="goToSchedule" class="btn-add">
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
                <div class="room-code-row">
                  <span class="room-code-label">房间码</span>
                  <span class="room-code">{{ meeting.roomId }}</span>
                  <button @click="copyRoomCode(meeting.roomId)" class="btn-copy-sm">复制</button>
                </div>
              </div>
              <div class="meeting-actions">
                <button
                  @click="enterRoom(meeting)"
                  class="btn-enter"
                >
                  进入房间
                </button>
              </div>
            </div>

            <div v-if="upcomingMeetings.length === 0" class="empty-state">
              <p>暂无即将开始的面试</p>
              <button @click="goToSchedule" class="btn-link">立即预约</button>
            </div>
          </div>
        </section>

        <!-- 待评价提示（仅面试官） -->
        <section v-if="isInterviewer && pendingReviewRecords.length > 0" class="section pending-review">
          <div class="section-header">
            <div class="section-title-row">
              <span class="icon">⭐</span>
              <h2>待评价 ({{ pendingReviewRecords.length }})</h2>
            </div>
          </div>
          <div class="pending-review-list">
            <div v-for="record in pendingReviewRecords" :key="record.id" class="pending-review-item">
              <div class="pending-info">
                <div class="pending-avatar">
                  <img v-if="record.candidateAvatar" :src="record.candidateAvatar" alt="avatar" />
                  <span v-else>{{ record.candidateName?.charAt(0) || '?' }}</span>
                </div>
                <div class="pending-details">
                  <h4>{{ record.candidateName }}</h4>
                  <p>{{ record.position }} · {{ formatDate(record.date) }}</p>
                </div>
              </div>
              <button class="btn-evaluate" @click="openReviewModal(record)">
                立即评价
              </button>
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
              @edit-review="openReviewModal"
            />

            <!-- 添加新面试卡片（仅企业用户） -->
            <div v-if="canCreateMeeting" class="add-card" @click="goToSchedule">
              <div class="add-icon">+</div>
              <span>安排新面试</span>
            </div>
          </div>
        </section>
      </div>

      <!-- 右侧：统计和快捷操作（仅企业用户） -->
      <div v-if="canCreateMeeting" class="content-right">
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
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import RecordCard from '@/components/interview/RecordCard.vue';
import ReviewModal from '@/components/interview/ReviewModal.vue';
import type { Meeting, InterviewRecord, ParticipantRole, MeetingStatus, InterviewStats } from './types';
import { api } from '@/utils/user';
import { useUserStore } from '@/stores/api';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

// 实际角色从 store 获取
const actualRole = computed(() => userStore.user?.role || 'user');

// 企业用户权限：interviewer 和 admin 可以创建会议
const canCreateMeeting = computed(() => {
  return ['interviewer', 'admin'].includes(actualRole.value);
});

// 面试官权限：可以评价、管理会议
const isInterviewer = computed(() => {
  return ['interviewer', 'admin'].includes(actualRole.value);
});

// 用户角色（用于视图切换显示）
const userRole = ref<ParticipantRole>('interviewer');
const joinRoomId = ref('');
const editingMeeting = ref<Meeting | null>(null);
const showReviewModal = ref(false);
const reviewModalData = ref<InterviewRecord | null>(null);

interface ReviewSubmitData {
  score: number;
  dimensions: Record<string, number>;
  detailedReview: string;
  tags: string[];
  summary: string;
  recommendation: string;
}

// 真实数据
const upcomingMeetings = ref<Meeting[]>([]);
const interviewRecords = ref<InterviewRecord[]>([]);
const stats = ref<InterviewStats>({
  pendingCount: 0,
  passRate: 0,
  totalInterviews: 0
});

// 招聘广告数据
interface RecruitmentAd {
  company: string;
  position: string;
  tags: string[];
  salary: string;
  gradient: string;
  url?: string;
}

const recruitmentAds: RecruitmentAd[] = [
  {
    company: '字节跳动',
    position: '高级前端工程师',
    tags: ['React', 'TypeScript', 'Vue'],
    salary: '35-55K · 16薪',
    gradient: 'linear-gradient(135deg, #475569 0%, #64748b 100%)',
    url: '/community'
  },
  {
    company: '阿里巴巴',
    position: '资深Java开发工程师',
    tags: ['Java', 'Spring Cloud', '分布式'],
    salary: '40-70K · 15薪',
    gradient: 'linear-gradient(135deg, #78716c 0%, #a8a29e 100%)',
    url: '/community'
  },
  {
    company: '腾讯',
    position: '后台开发工程师',
    tags: ['C++', 'Linux', '网络编程'],
    salary: '30-50K · 14薪',
    gradient: 'linear-gradient(135deg, #57534e 0%, #78716c 100%)',
    url: '/community'
  },
  {
    company: '美团',
    position: '算法工程师',
    tags: ['Python', '机器学习', '深度学习'],
    salary: '38-60K · 13薪',
    gradient: 'linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)',
    url: '/community'
  },
  {
    company: '华为',
    position: '嵌入式软件开发',
    tags: ['C/C++', 'RTOS', '驱动开发'],
    salary: '25-45K · 12薪',
    gradient: 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
    url: '/community'
  }
];

const currentAdIndex = ref(0);
let adTimer: ReturnType<typeof setInterval> | null = null;

const startAdRotation = () => {
  adTimer = setInterval(() => {
    currentAdIndex.value = (currentAdIndex.value + 1) % recruitmentAds.length;
  }, 4000);
};

const stopAdRotation = () => {
  if (adTimer) {
    clearInterval(adTimer);
    adTimer = null;
  }
};

const handleAdClick = (ad: RecruitmentAd) => {
  if (ad.url) {
    router.push(ad.url);
  }
};

// 待评价的记录（面试官视图下未评价的）
const pendingReviewRecords = computed(() => {
  if (userRole.value !== 'interviewer') return [];
  return interviewRecords.value.filter(record => !record.reviewed);
});

const formatTime = (timeStr: string) => {
  if (!timeStr) return '';
  const date = new Date(timeStr);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
};

const formatDate = (dateStr: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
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
        duration: 60,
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
        reviewed: item.reviewed ?? false,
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

// 打开评价弹窗
const openReviewModal = (record: InterviewRecord) => {
  reviewModalData.value = record;
  showReviewModal.value = true;
};

// 关闭评价弹窗
const closeReviewModal = () => {
  showReviewModal.value = false;
  reviewModalData.value = null;
};

// 处理评价提交
const handleReviewSubmit = async (data: ReviewSubmitData) => {
  if (!reviewModalData.value) return;

  const payload = {
    score: data.score,
    result: data.recommendation || 'pending',
    tags: data.tags,
    comments: data.detailedReview,
  };

  try {
    await api.post(`/room/interview-records/${reviewModalData.value.id}/review`, payload);

    // 更新本地记录状态
    const index = interviewRecords.value.findIndex(r => r.id === reviewModalData.value?.id);
    if (index !== -1) {
      const existingRecord = interviewRecords.value[index]!;
      interviewRecords.value[index] = {
        ...existingRecord,
        score: payload.score,
        result: payload.result,
        tags: payload.tags,
        detailedReview: payload.comments,
        reviewed: true,
      };
    }

    ElMessage.success('评价已保存');
    closeReviewModal();
    fetchDashboardData();
  } catch (error: any) {
    // API不存在时，使用本地存储作为临时方案
    if (error?.response?.status === 404 || error?.response?.data?.detail) {
      const backendMsg = error?.response?.data?.detail || '评价API暂未实现';
      console.warn(backendMsg);
      const localReviews = JSON.parse(localStorage.getItem('local_reviews') || '{}');
      localReviews[reviewModalData.value.id] = {
        ...payload,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem('local_reviews', JSON.stringify(localReviews));
      ElMessage.success('评价已保存（本地）');

      // 更新本地记录状态
      const idx = interviewRecords.value.findIndex(r => r.id === reviewModalData.value?.id);
      if (idx !== -1) {
        const existingRecord = interviewRecords.value[idx]!;
        interviewRecords.value[idx] = {
          ...existingRecord,
          score: payload.score,
          result: payload.result,
          tags: payload.tags,
          detailedReview: payload.comments,
          reviewed: true,
        };
      }
      closeReviewModal();
    } else {
      console.error('Failed to submit review:', error);
      ElMessage.error('保存评价失败，请重试');
    }
  }
};

// 处理快捷跳过
const handleReviewSkip = async (data: { score: number }) => {
  if (!reviewModalData.value) return;

  const payload = {
    score: data.score,
    result: 'pending',
    tags: [],
    comments: '',
  };

  try {
    await api.post(`/room/interview-records/${reviewModalData.value.id}/review`, payload);

    // 更新本地记录状态
    const index = interviewRecords.value.findIndex(r => r.id === reviewModalData.value?.id);
    if (index !== -1) {
      const existingRecord = interviewRecords.value[index]!;
      interviewRecords.value[index] = {
        ...existingRecord,
        score: data.score,
        reviewed: true,
      };
    }

    ElMessage.success('已使用默认分数保存');
    closeReviewModal();
  } catch (error: any) {
    // API不存在时，使用本地存储作为临时方案
    if (error?.response?.status === 404 || error?.response?.data?.detail) {
      const backendMsg = error?.response?.data?.detail || '评价API暂未实现';
      console.warn(backendMsg);
      const localReviews = JSON.parse(localStorage.getItem('local_reviews') || '{}');
      localReviews[reviewModalData.value.id] = {
        ...payload,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem('local_reviews', JSON.stringify(localReviews));
      ElMessage.success('已使用默认分数保存（本地）');

      // 更新本地记录状态
      const idx = interviewRecords.value.findIndex(r => r.id === reviewModalData.value?.id);
      if (idx !== -1) {
        const existingRecord = interviewRecords.value[idx]!;
        interviewRecords.value[idx] = {
          ...existingRecord,
          score: data.score,
          reviewed: true,
        };
      }
      closeReviewModal();
    } else {
      console.error('Failed to skip review:', error);
      ElMessage.error('操作失败，请重试');
    }
  }
};

const joinRoom = () => {
  if (!joinRoomId.value.trim()) return;
  router.push(`/interview/room/${joinRoomId.value.trim()}`);
};

const copyRoomCode = async (roomId: string) => {
  try {
    await navigator.clipboard.writeText(roomId);
    ElMessage.success('房间码已复制');
  } catch {
    ElMessage.error('复制失败');
  }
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
  const tempRoomId = Math.random().toString(36).substring(2, 11).toUpperCase();
  router.push(`/interview/room/${tempRoomId}?mode=quick`);
};

const goToRoomManager = () => {
  router.push('/interview/room-manager');
};

onMounted(() => {
  // 从 Pinia store 获取用户角色
  if (userStore.user) {
    userRole.value = ['interviewer', 'admin'].includes(userStore.user.role) ? 'interviewer' : 'interviewee';
  }

  fetchDashboardData().then(() => {
    // 检查URL query参数中是否有reviewId，有则自动弹出评价窗口
    const reviewId = route.query.reviewId;
    if (reviewId && userRole.value === 'interviewer') {
      const recordId = Number(reviewId);
      const record = interviewRecords.value.find(r => r.id === recordId);
      if (record) {
        openReviewModal(record);
      } else {
        // 记录可能还没保存到列表，创建一个临时记录
        const tempRecord = {
          id: recordId,
          candidateName: '候选人',
          position: '未知岗位',
          score: 0,
          tags: [] as string[],
          summary: '',
          date: new Date().toISOString(),
          reviewed: false,
        } as InterviewRecord;
        openReviewModal(tempRecord);
      }
    }
  });

  // 监听面试结束事件，弹出评价窗口
  window.addEventListener('interview-ended', handleInterviewEnded as EventListener);

  // 启动招聘广告轮播
  startAdRotation();
});

// 清理事件监听
onBeforeUnmount(() => {
  window.removeEventListener('interview-ended', handleInterviewEnded as EventListener);
  stopAdRotation();
});

// 处理面试结束事件
const handleInterviewEnded = (event: CustomEvent) => {
  const { recordId, candidateName, position } = event.detail || {};
  if (recordId && userRole.value === 'interviewer') {
    // 查找对应的记录并打开评价弹窗
    const record = interviewRecords.value.find(r => r.id === recordId);
    if (record) {
      openReviewModal(record);
    } else {
      // 如果记录不存在，创建一个临时记录用于评价
      const tempRecord = {
        id: recordId,
        candidateName: candidateName || '候选人',
        position: position || '未知岗位',
        score: 0,
        tags: [] as string[],
        summary: '',
        date: new Date().toISOString(),
        reviewed: false,
      } as InterviewRecord;
      openReviewModal(tempRecord);
    }
  }
};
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
  width: 100%;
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
  gap: 20px;
  padding: 16px 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.meeting-time {
  min-width: 70px;
}

.meeting-time .time {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.meeting-info {
  flex: 1;
  min-width: 0;
}

.meeting-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.meeting-title .candidate {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}

.meeting-title .divider {
  color: #d1d5db;
}

.meeting-title .position {
  font-size: 13px;
  color: #6b7280;
}

.room-code-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.room-code-label {
  font-size: 12px;
  color: #9ca3af;
}

.room-code {
  font-family: monospace;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  background: #f3f4f6;
  padding: 2px 8px;
  border-radius: 4px;
}

.btn-copy-sm {
  padding: 4px 10px;
  font-size: 12px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-copy-sm:hover {
  background: #f9fafb;
  color: #111827;
  border-color: #9ca3af;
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
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  background: #111827;
  color: white;
}

.btn-enter:hover {
  background: #374151;
}

/* 待评价区域 */
.pending-review {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border: 1px solid #fcd34d;
}

.pending-review .section-header .section-title-row .icon {
  color: #f59e0b;
}

.pending-review-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pending-review-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: white;
  border-radius: 10px;
  border: 1px solid #fef3c7;
}

.pending-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pending-avatar {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.pending-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pending-details h4 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #18181b;
}

.pending-details p {
  margin: 4px 0 0;
  font-size: 13px;
  color: #71717a;
}

.btn-evaluate {
  padding: 8px 16px;
  background: #18181b;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-evaluate:hover {
  background: #27272a;
  transform: translateY(-1px);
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

/* 招聘广告轮播 */
.recruitment-carousel {
  position: relative;
  width: 100%;
  height: 120px;
  margin-bottom: 20px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.carousel-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.carousel-slide {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  position: relative;
}

.ad-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 28px;
  height: 100%;
  box-sizing: border-box;
}

.ad-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.92;
}

.ad-left {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ad-company {
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.ad-position {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
}

.ad-tags {
  display: flex;
  gap: 8px;
  margin-top: 2px;
}

.ad-tag {
  padding: 3px 10px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  font-size: 12px;
  color: #ffffff;
  font-weight: 500;
}

.ad-salary {
  margin-top: 4px;
  font-size: 15px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.ad-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.ad-logo {
  width: 52px;
  height: 52px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  color: #475569;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ad-btn {
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}

.ad-btn:hover {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.carousel-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.dot.active {
  width: 20px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.95);
}
</style>
