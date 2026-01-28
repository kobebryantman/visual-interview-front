<template>
  <div class="comments-section">
    <div class="comments-panel">
      <div class="panel-header">
        <h3>讨论区</h3>
        <span class="comment-count">{{ comments.length }} 条评论</span>
      </div>

      <div class="comments-content">
        <!-- 发表评论 -->
        <div class="comment-input-section">
          <textarea
            v-model="newComment"
            class="comment-textarea"
            placeholder="发表你的看法..."
            rows="3"
          ></textarea>
          <div class="comment-input-actions">
            <button
              class="submit-comment-btn"
              @click="submitComment"
              :disabled="!newComment.trim()"
            >
              发表评论
            </button>
          </div>
        </div>

        <!-- 评论列表 -->
        <div class="comments-list">
          <div class="comment-item" v-for="comment in comments" :key="comment.id">
            <div class="comment-avatar">
              <div class="avatar-placeholder">{{ comment.user_id }}</div>
            </div>
            <div class="comment-body">
              <div class="comment-header">
                <span class="comment-user">用户{{ comment.user_id }}</span>
                <span class="comment-time">{{ formatCommentTime(comment.created_at) }}</span>
              </div>
              <div class="comment-content">{{ comment.content }}</div>
              <div class="comment-actions">
                <button 
                  class="comment-action-btn" 
                  :class="{ active: comment.is_liked }"
                  @click="comment.is_liked ? unlikeComment(comment.id) : likeComment(comment.id)"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path
                      d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
                    />
                  </svg>
                  {{ comment.likes_count }}
                </button>
                <button class="comment-action-btn" @click="startReply(comment.id)">
                  回复
                </button>
              </div>
              
              <!-- 回复输入框 -->
              <div v-if="replyingTo === comment.id" class="reply-input-section">
                <textarea
                  v-model="replyContent"
                  class="reply-textarea"
                  placeholder="回复评论..."
                  rows="2"
                ></textarea>
                <div class="reply-input-actions">
                  <button class="cancel-reply-btn" @click="cancelReply">取消</button>
                  <button 
                    class="submit-reply-btn" 
                    @click="submitReply(comment.id)"
                    :disabled="!replyContent.trim()"
                  >
                    发送回复
                  </button>
                </div>
              </div>
              
              <!-- 回复列表 -->
              <div v-if="comment.replies && comment.replies.length > 0" class="replies-list">
                <div 
                  class="reply-item" 
                  v-for="reply in comment.replies" 
                  :key="reply.id"
                >
                  <div class="reply-avatar">
                    <div class="avatar-placeholder">{{ reply.user_id }}</div>
                  </div>
                  <div class="reply-body">
                    <div class="reply-header">
                      <span class="reply-user">用户{{ reply.user_id }}</span>
                      <span class="reply-time">{{ formatCommentTime(reply.created_at) }}</span>
                    </div>
                    <div class="reply-content">{{ reply.content }}</div>
                    <div class="reply-actions">
                      <button 
                        class="comment-action-btn" 
                        :class="{ active: reply.is_liked }"
                        @click="reply.is_liked ? unlikeComment(reply.id) : likeComment(reply.id)"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path
                            d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
                          />
                        </svg>
                        {{ reply.likes_count }}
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
import { ref, onMounted } from 'vue'
import { api } from '@/utils/user'

const props = defineProps<{
  entityType: string
  entityId: number
}>()

const comments = ref<any[]>([])
const newComment = ref('')
const replyingTo = ref<number | null>(null)
const replyContent = ref('')

onMounted(async () => {
  await loadComments()
})

async function loadComments() {
  try {
    const response = await api.get(`/comments/entity/${props.entityType}/${props.entityId}`)
    comments.value = response.data
  } catch (error) {
    console.error('加载评论失败:', error)
  }
}

async function submitComment() {
  if (!newComment.value.trim()) {
    return
  }

  try {
    const response = await api.post('/comments/', {
      content: newComment.value,
      commentable_type: props.entityType,
      commentable_id: props.entityId,
    })
    
    comments.value.unshift(response.data)
    newComment.value = ''
  } catch (error) {
    console.error('发表评论失败:', error)
    alert('发表评论失败，请重试')
  }
}

async function submitReply(commentId: number) {
  if (!replyContent.value.trim()) {
    return
  }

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
    alert('回复评论失败，请重试')
  }
}

async function likeComment(commentId: number) {
  try {
    await api.post(`/comments/${commentId}/like`)
    
    const updateLikes = (commentList: any[]) => {
      for (const comment of commentList) {
        if (comment.id === commentId) {
          comment.likes_count++
          comment.is_liked = true
        }
        if (comment.replies) {
          updateLikes(comment.replies)
        }
      }
    }
    
    updateLikes(comments.value)
  } catch (error) {
    console.error('点赞失败:', error)
  }
}

async function unlikeComment(commentId: number) {
  try {
    await api.delete(`/comments/${commentId}/like`)
    
    const updateLikes = (commentList: any[]) => {
      for (const comment of commentList) {
        if (comment.id === commentId) {
          comment.likes_count--
          comment.is_liked = false
        }
        if (comment.replies) {
          updateLikes(comment.replies)
        }
      }
    }
    
    updateLikes(comments.value)
  } catch (error) {
    console.error('取消点赞失败:', error)
  }
}

function startReply(commentId: number) {
  replyingTo.value = commentId
  replyContent.value = ''
}

function cancelReply() {
  replyingTo.value = null
  replyContent.value = ''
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
  if (days < 7) return `${days}天前`
  
  return date.toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.comments-section {
  width: 100%;
  max-width: 1600px;
  padding: 0 24px;
  box-sizing: border-box;
  margin: 0 auto;
}

.comments-panel {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e8e8e8;
  min-height: 500px;
}

.comments-panel .panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
}

.comments-panel .panel-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
}

.comment-count {
  font-size: 14px;
  color: #999;
  font-weight: 500;
  background: #f0f0f0;
  padding: 6px 12px;
  border-radius: 20px;
}

.comments-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.comment-input-section {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e8e8e8;
}

.comment-textarea {
  width: 100%;
  min-height: 100px;
  padding: 16px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  background: #ffffff;
  transition: all 0.2s ease;
  box-sizing: border-box;
  line-height: 1.6;
}

.comment-textarea:focus {
  outline: none;
  border-color: #333;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.comment-input-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.submit-comment-btn {
  padding: 10px 24px;
  background: linear-gradient(135deg, #333 0%, #555 100%);
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.submit-comment-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #444 0%, #666 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.submit-comment-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

.submit-comment-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #e0e0e0;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  transition: all 0.2s ease;
}

.comment-item:hover {
  background: #f0f0f0;
  border-color: #d8d8d8;
}

.comment-avatar {
  flex-shrink: 0;
}

.avatar-placeholder {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #666 0%, #999 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

.comment-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.comment-user {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.comment-time {
  font-size: 13px;
  color: #999;
}

.comment-content {
  font-size: 14px;
  color: #4a4a4a;
  line-height: 1.7;
}

.comment-actions {
  display: flex;
  gap: 20px;
  margin-top: 6px;
}

.comment-action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  background: transparent;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #999;
  cursor: pointer;
  transition: all 0.2s ease;
}

.comment-action-btn svg {
  width: 16px;
  height: 16px;
}

.comment-action-btn:hover {
  background: #e8e8e8;
  color: #666;
}

.comment-action-btn:active {
  transform: scale(0.98);
}

.comment-action-btn.active {
  color: #333;
  background: #e0e0e0;
}

.comment-action-btn.active svg {
  fill: #333;
  stroke: #333;
}

.reply-input-section {
  margin-top: 16px;
  padding: 16px;
  background: #f0f0f0;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
}

.reply-textarea {
  width: 100%;
  min-height: 80px;
  padding: 12px 16px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: all 0.2s ease;
  background: #ffffff;
  line-height: 1.6;
}

.reply-textarea:focus {
  border-color: #333;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.reply-input-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 12px;
}

.cancel-reply-btn {
  padding: 8px 16px;
  border: 1px solid #e8e8e8;
  background: #ffffff;
  border-radius: 8px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cancel-reply-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.submit-reply-btn {
  padding: 8px 16px;
  border: none;
  background: #333;
  color: #fff;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.submit-reply-btn:hover {
  background: #555;
}

.submit-reply-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.replies-list {
  margin-top: 16px;
  padding-left: 20px;
  border-left: 2px solid #e8e8e8;
}

.reply-item {
  display: flex;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #e8e8e8;
}

.reply-item:last-child {
  border-bottom: none;
}

.reply-avatar {
  flex-shrink: 0;
}

.reply-avatar .avatar-placeholder {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #666 0%, #999 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.reply-body {
  flex: 1;
  min-width: 0;
}

.reply-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.reply-user {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
}

.reply-time {
  font-size: 12px;
  color: #999;
}

.reply-content {
  font-size: 14px;
  color: #4a4a4a;
  line-height: 1.6;
  word-wrap: break-word;
}

.reply-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comments-section {
    padding: 0 16px;
  }

  .comments-content {
    padding: 20px;
  }
}

/* 滚动条样式 */
.comments-content::-webkit-scrollbar {
  width: 6px;
}

.comments-content::-webkit-scrollbar-track {
  background: #f0f0f0;
}

.comments-content::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

.comments-content::-webkit-scrollbar-thumb:hover {
  background: #999;
}
</style>