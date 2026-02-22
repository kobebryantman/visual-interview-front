// 面试系统类型定义

export type ParticipantRole = 'interviewer' | 'interviewee';
export type MeetingStatus = 'scheduled' | 'ongoing' | 'ended' | 'cancelled';
export type InterviewStatus = 'pending' | 'passed' | 'rejected' | 'pending_review';

// 会议/面试预约
export interface Meeting {
  id: string | number; // Updated to support number from backend
  roomId: string;
  title?: string;
  position: string;
  candidateName: string;
  candidateEmail?: string;
  candidateId?: string;
  interviewerId?: string;
  interviewerName?: string;
  startTime: string;
  endTime?: string;
  duration?: number; // 分钟
  status: MeetingStatus;
  hasPassword?: boolean;
  password?: string;
  allowScreenShare?: boolean;
  enableAI?: boolean;
  allowRecord?: boolean;
  resumeUrl?: string; // 简历附件URL
  description?: string;
  createdAt?: string;
}

// 面试记录/评价
export interface InterviewRecord {
  id: string | number;
  meetingId?: string;
  candidateName: string;
  candidateAvatar?: string;
  interviewerName: string;
  interviewerAvatar?: string;
  position: string;
  score: number; // 0-10
  result?: string; // pass, reject, pending
  tags: string[];
  summary: string;
  detailedReview?: string;
  date: string;
  duration?: number;
  reviewed?: boolean;
  status?: InterviewStatus;
  // 评价维度
  dimensions?: {
    technical?: number; // 技术能力
    communication?: number; // 沟通能力
    logic?: number; // 逻辑思维
    culture?: number; // 文化匹配
    potential?: number; // 发展潜力
  };
}

export interface InterviewStats {
  pendingCount: number;
  passRate: number;
  totalInterviews: number;
}


// 会议参与者
export interface Participant {
  id: string;
  userId: string;
  name: string;
  avatar?: string;
  role: ParticipantRole;
  isOnline: boolean;
  joinedAt?: string;
  hasCamera: boolean;
  hasMicrophone: boolean;
  isScreenSharing: boolean;
  peerId?: string;
}

// 屏幕共享状态
export interface ScreenShareState {
  isSharing: boolean;
  sharerId?: string;
  sharerName?: string;
  producerId?: string;
  startedAt?: string;
}

// 聊天消息
export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: ParticipantRole;
  content: string;
  type: 'text' | 'system';
  timestamp: string;
}

// 实时评价表单
export interface ReviewForm {
  score: number;
  tags: string[];
  summary: string;
  detailedReview: string;
  dimensions: {
    technical: number;
    communication: number;
    logic: number;
    culture: number;
    potential: number;
  };
  recommendation: 'strong_yes' | 'yes' | 'maybe' | 'no' | 'strong_no';
}

// 面试大纲/题目
export interface InterviewOutline {
  id: string;
  title: string;
  items: OutlineItem[];
}

export interface OutlineItem {
  id: string;
  type: 'technical' | 'behavioral' | 'scenario' | 'project';
  question: string;
  expectedAnswer?: string;
  duration: number; // 建议时长
  completed: boolean;
  notes?: string;
  score?: number;
}

// 简历信息
export interface ResumeInfo {
  name: string;
  email: string;
  phone?: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects?: Project[];
  fileUrl?: string;
}

export interface Education {
  school: string;
  degree: string;
  major: string;
  startYear: string;
  endYear: string;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  name: string;
  role: string;
  description: string;
  technologies: string[];
}
