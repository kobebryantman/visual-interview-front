# 面试房间组件设计方案

## 组件结构

```
src/components/interview/
├── InterviewRoom.vue        # 主容器组件
├── VideoArea.vue           # 视频区域组件
├── ControlBar.vue          # 控制栏组件
├── ParticipantsList.vue    # 参与者列表组件
├── EventLog.vue            # 事件日志组件
├── ScreenShareDialog.vue   # 屏幕共享选择对话框
├── RoomService.ts          # 房间服务（API调用）
├── MediaService.ts         # 媒体服务（音视频管理）
└── types.ts                # 类型定义
```

## 组件功能设计

### 1. InterviewRoom.vue（主容器组件）

**功能**：
- 管理整体布局和状态
- 协调各个子组件
- 处理房间生命周期

**Props**：
- 无

**事件**：
- 无

**核心方法**：
- `onRoomJoined(room: RoomDetail)` - 处理房间加入
- `onRoomLeft()` - 处理房间离开
- `connectMedia()` - 连接媒体
- `disconnectMedia()` - 断开媒体

### 2. VideoArea.vue（视频区域组件）

**功能**：
- 显示本地和远程视频
- 处理屏幕共享显示
- 管理视频布局

**Props**：
- `currentRoom: RoomDetail | null`
- `isRemoteScreenSharing: boolean`
- `isCurrentUserScreenSharing: boolean`
- `remoteScreenSharerName: string`

**事件**：
- `watch-screen-share` - 查看屏幕共享
- `stop-watching-screen` - 停止查看屏幕共享

**核心方法**：
- 无（纯展示组件）

### 3. ControlBar.vue（控制栏组件）

**功能**：
- 提供音视频控制按钮
- 提供屏幕共享按钮
- 提供结束会议/离开按钮

**Props**：
- `currentRoom: RoomDetail | null`
- `isRemoteScreenSharing: boolean`
- `isCurrentUserScreenSharing: boolean`
- `mediaManager: MediasoupMediaManager`

**事件**：
- `toggle-audio` - 切换麦克风
- `toggle-video` - 切换摄像头
- `toggle-screen-share` - 切换屏幕共享
- `end-meeting` - 结束会议
- `leave-meeting` - 离开会议

**核心方法**：
- 无（事件触发组件）

### 4. ParticipantsList.vue（参与者列表组件）

**功能**：
- 显示所有参与者信息
- 显示参与者媒体状态

**Props**：
- `currentRoom: RoomDetail | null`
- `participants: RoomParticipantInfo[]`
- `mediaManager: MediasoupMediaManager`
- `isCurrentUserScreenSharing: boolean`

**事件**：
- 无（纯展示组件）

**核心方法**：
- 无

### 5. EventLog.vue（事件日志组件）

**功能**：
- 显示会议事件日志
- 提供清空日志功能

**Props**：
- `logs: Array<{ time: string; message: string; type: 'info' | 'success' | 'error' }>`

**事件**：
- `clear-logs` - 清空日志

**核心方法**：
- 无（纯展示组件）

### 6. ScreenShareDialog.vue（屏幕共享选择对话框）

**功能**：
- 提供屏幕共享选项
- 处理用户选择

**Props**：
- `visible: boolean`

**事件**：
- `start-screen-share(type: 'screen' | 'window')` - 开始屏幕共享
- `cancel` - 取消

**核心方法**：
- 无（事件触发组件）

### 7. RoomService.ts（房间服务）

**功能**：
- 封装房间相关的API调用
- 提供房间管理功能

**核心方法**：
- `createRoom(request: RoomCreateRequest): Promise<RoomDetail>`
- `joinRoom(request: RoomJoinRequest): Promise<RoomDetail>`
- `leaveRoom(roomId: string): Promise<void>`
- `endRoom(roomId: string): Promise<void>`
- `getRoomInfo(roomId: string): Promise<RoomDetail>`
- `updateMediaStatus(roomId: string, hasCamera: boolean, hasMicrophone: boolean): Promise<void>`
- `screenShare(roomId: string, action: 'start' | 'stop'): Promise<void>`

### 8. MediaService.ts（媒体服务）

**功能**：
- 管理本地音视频设备
- 处理屏幕共享
- 封装MediasoupMediaManager

**核心方法**：
- `getLocalStream(): Promise<MediaStream>`
- `toggleAudio(): boolean`
- `toggleVideo(): boolean`
- `startScreenShare(): Promise<MediaStream>`
- `stopScreenShare(): void`
- `isScreenSharing(): boolean`
- `hasAudio(): boolean`
- `hasVideo(): boolean`
- `cleanup(): void`

### 9. types.ts（类型定义）

**功能**：
- 定义所有相关类型

**核心类型**：
- `RoomDetail`
- `RoomParticipantInfo`
- `ParticipantRole`
- `RoomCreateRequest`
- `RoomJoinRequest`

## 实现方案

### 前端实现

1. **创建组件文件结构**
2. **实现类型定义**
3. **实现服务层**
4. **实现各个组件**
5. **集成到主页面**

### 后端API设计

**核心API**：
- `POST /room/create` - 创建房间
- `POST /room/join` - 加入房间
- `POST /room/leave` - 离开房间
- `DELETE /room/{room_id}` - 结束房间
- `GET /room/{room_id}` - 获取房间信息
- `POST /room/{room_id}/update-media-status` - 更新媒体状态
- `POST /room/{room_id}/screen-share` - 屏幕共享控制

**数据结构**：
- `Room` - 房间信息
- `RoomParticipant` - 参与者信息
- `RoomStatus` - 房间状态
- `ParticipantRole` - 参与者角色

## 技术要点

1. **状态管理**：
   - 使用Vue 3的Composition API
   - 所有状态从后端获取，确保一致性
   - 使用计算属性派生状态

2. **媒体处理**：
   - 使用Mediasoup进行音视频管理
   - 支持屏幕共享
   - 处理媒体设备权限

3. **WebSocket通信**：
   - 使用WebSocket进行实时信令
   - 处理参与者加入/离开事件
   - 同步屏幕共享状态

4. **错误处理**：
   - 优雅处理网络错误
   - 处理媒体设备错误
   - 提供用户友好的错误提示

5. **性能优化**：
   - 懒加载组件
   - 优化视频渲染
   - 减少不必要的API调用

## 开发计划

1. **阶段一**：创建组件结构和类型定义
2. **阶段二**：实现服务层
3. **阶段三**：实现各个功能组件
4. **阶段四**：集成到主页面
5. **阶段五**：测试和优化

## 预期效果

- 模块化、可维护的代码结构
- 清晰的组件职责划分
- 良好的用户体验
- 稳定的音视频通信
- 可靠的屏幕共享功能
