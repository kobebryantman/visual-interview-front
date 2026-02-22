// 参与者角色
export type ParticipantRole = 'interviewer' | 'interviewee';

// 房间状态
export type RoomStatus = 'waiting' | 'active' | 'ended';

// 房间类型
export type RoomType = 'interview' | 'meeting';

// 屏幕共享类型
export type ScreenShareType = 'screen' | 'window';

// 面试记录接口
export interface InterviewRecord {
  id?: string | number;
  candidateName: string;
  candidateAvatar?: string;
  interviewerName: string;
  interviewerAvatar?: string;
  position: string;
  score: number;
  result?: string;
  summary: string;
  tags: string[];
  date: string;
  duration?: number;
  reviewed?: boolean;
  detailedReview?: string;
  dimensions?: {
    technical?: number;
    communication?: number;
    logic?: number;
    culture?: number;
    potential?: number;
  };
}

// 面试评估表单接口
export interface ReviewForm {
  score: number;
  dimensions: {
    technical: number;
    communication: number;
    logic: number;
    culture: number;
    potential: number;
  };
  summary: string;
  detailedReview: string;
  tags: string[];
  recommendation: string;
}

// 会议接口
export interface Meeting {
  id?: number;
  roomId?: string;
  title: string;
  description?: string;
  startTime: string;
  duration: number;
  allowScreenShare: boolean;
  enableAI: boolean;
  allowRecord: boolean;
  position?: string;
  candidateName?: string;
  candidateEmail?: string;
}

// 参与者信息接口
export interface RoomParticipantInfo {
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
}

// 房间信息接口
export interface RoomInfo {
  id: number;
  room_id: string;
  title?: string;
  description?: string;
  host_id: number;
  host_name?: string;
  host_avatar?: string;
  room_type: RoomType;
  max_participants: number;
  status: RoomStatus;
  current_participants: number;
  has_password: boolean;
  created_at: string;
  started_at?: string;
  ended_at?: string;
  screen_sharer_id?: number;
  screen_share_started_at?: string;
  is_screen_sharing: boolean;
}

// 房间详情接口（包含参与者信息）
export interface RoomDetail extends RoomInfo {
  participants: RoomParticipantInfo[];
  is_host: boolean;
  is_interviewer: boolean;
  is_interviewee: boolean;
  my_role?: ParticipantRole;
}

// 创建房间请求
export interface RoomCreateRequest {
  title?: string;
  description?: string;
  password?: string;
}

// 加入房间请求
export interface RoomJoinRequest {
  room_id: string;
  password?: string;
  role?: ParticipantRole;
}

// 屏幕共享请求
export interface ScreenShareRequest {
  action: 'start' | 'stop';
  type?: ScreenShareType;
}

// 媒体状态更新请求
export interface MediaStatusUpdateRequest {
  has_camera: boolean;
  has_microphone: boolean;
}

// 聊天消息接口
export interface ChatMessage {
  id?: number;
  text: string;
  username: string;
  avatar?: string;
  time: string;
  isMine: boolean;
  type?: 'system' | 'chat';
}

// 日志消息接口
export interface LogMessage {
  time: string;
  message: string;
  type: 'info' | 'success' | 'error';
}

// API响应基础接口
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  detail?: string;
}

// 房间创建响应
export interface RoomCreateResponse {
  success: boolean;
  message: string;
  data: RoomDetail;
}

// 房间加入响应
export interface RoomJoinResponse {
  success: boolean;
  message: string;
  data: RoomDetail;
}

// 屏幕共享响应
export interface ScreenShareResponse {
  success: boolean;
  message: string;
  data?: {
    is_screen_sharing: boolean;
    screen_sharer_id?: number;
  };
}
