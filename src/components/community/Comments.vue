<template>
  <div class="comments-section">
    <div class="comments-panel">
      <!-- 头部：标题与排序/统计 -->
      <div class="panel-header">
        <div class="header-left">
          <h3>讨论</h3>
          <span class="count-badge" v-if="comments.length">{{ comments.length }}</span>
        </div>
        <div class="header-right">
          <!-- 预留排序功能 -->
        </div>
      </div>

      <div class="comments-body">
        <!-- 输入框区域 -->
        <div class="input-area">
          <div class="user-avatar">
            <div class="avatar-circle">我</div>
          </div>
          <div class="input-wrapper">
            <textarea
              v-model="newComment"
              class="comment-input"
              placeholder="发表你的看法..."
              rows="1"
              @focus="isInputFocused = true"
              @blur="handleInputBlur"
            ></textarea>
            <div class="input-footer" v-show="isInputFocused || newComment">
              <button
                class="submit-btn"
                @click="submitComment"
                :disabled="!newComment.trim()"
              >
                评论
              </button>
            </div>
          </div>
        </div>

        <!-- 评论列表 -->
        <div class="list-area">
          <div v-if="comments.length === 0" class="empty-state">
            暂无评论，来抢沙发吧~
          </div>
          
          <div class="comment-item" v-for="comment in comments" :key="comment.id">
            <div class="item-avatar">
              <div class="avatar-circle">{{ comment.user_id }}</div>
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <span class="username">用户 {{ comment.user_id }}</span>
                <span class="time">{{ formatCommentTime(comment.created_at) }}</span>
              </div>
              
              <div class="item-text">{{ comment.content }}</div>
              
              <div class="item-actions">
                <button 
                  class="action-btn" 
                  :class="{ active: comment.is_liked }"
                  @click="comment.is_liked ? unlikeComment(comment.id) : likeComment(comment.id)"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                  </svg>
                  <span v-if="comment.likes_count">{{ comment.likes_count }}</span>
                  <span v-else>赞</span>
                </button>
                
                <button class="action-btn" @click="startReply(comment.id)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  回复
                </button>
              </div>

              <!-- 回复输入框 -->
              <div v-if="replyingTo === comment.id" class="reply-box">
                <textarea
                  v-model="replyContent"
                  class="reply-input"
                  placeholder="写下你的回复..."
                  rows="2"
                  ref="replyInputRef"
                ></textarea>
                <div class="reply-footer">
                  <button class="cancel-btn" @click="cancelReply">取消</button>
                  <button 
                    class="confirm-btn" 
                    @click="submitReply(comment.id)"
                    :disabled="!replyContent.trim()"
                  >
                    回复
                  </button>
                </div>
              </div>

              <!-- 回复列表 (嵌套) -->
              <div v-if="comment.replies && comment.replies.length > 0" class="replies-list">
                <div class="reply-item" v-for="reply in comment.replies" :key="reply.id">
                  <div class="item-avatar small">
                    <div class="avatar-circle small">{{ reply.user_id }}</div>
                  </div>
                  <div class="item-content">
                    <div class="item-header">
                      <span class="username">用户 {{ reply.user_id }}</span>
                      <span class="time">{{ formatCommentTime(reply.created_at) }}</span>
                    </div>
                    <div class="item-text">{{ reply.content }}</div>
                    <div class="item-actions">
                      <button 
                        class="action-btn"
                        :class="{ active: reply.is_liked }"
                        @click="reply.is_liked ? unlikeComment(reply.id) : likeComment(reply.id)"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                        </svg>
                        <span v-if="reply.likes_count">{{ reply.likes_count }}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { api } from '@/utils/user'

const props = defineProps<{
  entityType: string
  entityId: number
}>()

const emit = defineEmits<{
  (e: 'count', count: number): void
}>()

const comments = ref<any[]>([])
const newComment = ref('')
const replyingTo = ref<number | null>(null)
const replyContent = ref('')
const isInputFocused = ref(false)
const replyInputRef = ref<HTMLTextAreaElement | null>(null)

onMounted(async () => {
  await loadComments()
})

async function loadComments() {
  try {
    const response = await api.get(`/comments/entity/${props.entityType}/${props.entityId}`)
    comments.value = response.data
    emit('count', comments.value.length)
  } catch (error) {
    console.error('加载评论失败:', error)
  }
}

async function submitComment() {
  if (!newComment.value.trim()) return

  try {
    const response = await api.post('/comments/', {
      content: newComment.value,
      commentable_type: props.entityType,
      commentable_id: props.entityId,
    })
    
    comments.value.unshift(response.data)
    emit('count', comments.value.length)
    newComment.value = ''
    isInputFocused.value = false
  } catch (error) {
    console.error('发表评论失败:', error)
  }
}

async function submitReply(commentId: number) {
  if (!replyContent.value.trim()) return

  try {
    const response = await api.post('/comments/', {
      content: replyContent.value,
      commentable_type: props.entityType,
      commentable_id: props.entityId,
      parent_id: commentId,
    })
    
    const parentComment = comments.value.find(c => c.id === commentId)
    if (parentComment) {
      if (!parentComment.replies) {
        parentComment.replies = []
      }
      parentComment.replies.push(response.data)
    }
    
    replyContent.value = ''
    replyingTo.value = null
  } catch (error) {
    console.error('回复评论失败:', error)
  }
}

async function likeComment(commentId: number) {
  try {
    await api.post(`/comments/${commentId}/like`)
    updateLikes(comments.value, commentId, 1, true)
  } catch (error) {
    console.error('点赞失败:', error)
  }
}

async function unlikeComment(commentId: number) {
  try {
    await api.delete(`/comments/${commentId}/like`)
    updateLikes(comments.value, commentId, -1, false)
  } catch (error) {
    console.error('取消点赞失败:', error)
  }
}

function updateLikes(list: any[], id: number, delta: number, status: boolean) {
  for (const item of list) {
    if (item.id === id) {
      item.likes_count += delta
      item.is_liked = status
      return
    }
    if (item.replies) {
      updateLikes(item.replies, id, delta, status)
    }
  }
}

function startReply(commentId: number) {
  replyingTo.value = commentId
  replyContent.value = ''
  nextTick(() => {
    // Focus reply input if needed (requires ref array handling)
  })
}

function cancelReply() {
  replyingTo.value = null
  replyContent.value = ''
}

function handleInputBlur() {
  if (!newComment.value) {
    isInputFocused.value = false
  }
}

function formatCommentTime(time: string) {
  const date = new Date(time)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 30) return `${days}天前`
  
  return date.toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.comments-section {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  font-family: 'Inter', sans-serif;
}

.comments-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.panel-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e4e4e7;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-left h3 {
  font-size: 15px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.count-badge {
  background: #f4f4f5;
  color: #52525b;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.comments-body {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.input-area {
  padding: 20px;
  border-bottom: 1px solid #e4e4e7;
  display: flex;
  gap: 12px;
  background: #fafafa;
}

.user-avatar {
  flex-shrink: 0;
}

.avatar-circle {
  width: 36px;
  height: 36px;
  background: #18181b;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
}

.input-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.comment-input {
  width: 100%;
  min-height: 40px;
  padding: 10px 12px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  background: #fff;
  color: #18181b;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.5;
  resize: none;
  transition: all 0.2s;
  outline: none;
}

.comment-input:focus {
  border-color: #a1a1aa;
  background: #fff;
  box-shadow: 0 0 0 2px rgba(24, 24, 27, 0.05);
}

.input-footer {
  display: flex;
  justify-content: flex-end;
}

.submit-btn {
  background: #18181b;
  color: #fff;
  border: none;
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background: #27272a;
}

.submit-btn:disabled {
  background: #e4e4e7;
  color: #a1a1aa;
  cursor: not-allowed;
}

.list-area {
  flex: 1;
  padding: 0 20px 20px;
}

.empty-state {
  padding: 40px 0;
  text-align: center;
  color: #a1a1aa;
  font-size: 14px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 20px 0;
  border-bottom: 1px solid #f4f4f5;
}

.comment-item:last-child {
  border-bottom: none;
}

.item-avatar .avatar-circle {
  width: 32px;
  height: 32px;
  font-size: 12px;
  background: #f4f4f5;
  color: #52525b;
}

.item-content {
  flex: 1;
}

.item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.username {
  font-size: 13px;
  font-weight: 600;
  color: #18181b;
}

.time {
  font-size: 12px;
  color: #a1a1aa;
}

.item-text {
  font-size: 14px;
  line-height: 1.6;
  color: #3f3f46;
  margin-bottom: 8px;
  white-space: pre-wrap;
}

.item-actions {
  display: flex;
  gap: 16px;
}

.action-btn {
  background: transparent;
  border: none;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #71717a;
  cursor: pointer;
  transition: color 0.2s;
}

.action-btn:hover {
  color: #18181b;
}

.action-btn.active {
  color: #ef4444;
}

.action-btn svg {
  width: 14px;
  height: 14px;
}

.reply-box {
  margin-top: 12px;
  padding-left: 0;
}

.reply-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #e4e4e7;
  border-radius: 6px;
  font-size: 13px;
  margin-bottom: 8px;
  resize: none;
  outline: none;
}

.reply-input:focus {
  border-color: #a1a1aa;
}

.reply-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.cancel-btn {
  background: transparent;
  border: 1px solid #e4e4e7;
  color: #52525b;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}

.confirm-btn {
  background: #18181b;
  color: #fff;
  border: none;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}

.replies-list {
  margin-top: 12px;
  padding-left: 12px;
  border-left: 2px solid #f4f4f5;
}

.reply-item {
  display: flex;
  gap: 10px;
  padding: 12px 0;
}

.item-avatar.small .avatar-circle {
  width: 24px;
  height: 24px;
  font-size: 10px;
}
</style>