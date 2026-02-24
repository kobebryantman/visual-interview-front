<template>
  <div class="community-feed">
    <div class="feed-header">
      <div class="header-left">
        <h2 class="feed-title">{{ feedTitle }}</h2>
        <div class="sort-options">
          <span 
            class="sort-item" 
            :class="{ active: sortBy === 'newest' }"
            @click="changeSort('newest')"
          >最新</span>
          <span class="divider">|</span>
          <span 
            class="sort-item" 
            :class="{ active: sortBy === 'popular' }"
            @click="changeSort('popular')"
          >热门</span>
        </div>
      </div>
      <button class="create-btn" @click="showCreateModal = true">
        <span class="icon">+</span> 发布
      </button>
    </div>

    <div class="post-list" v-loading="loading">
      <div v-if="posts.length === 0 && !loading" class="empty-state">
        <div class="empty-icon">📝</div>
        <p>{{ emptyText }}</p>
      </div>

      <div 
        v-for="post in posts" 
        :key="post.id" 
        class="post-card"
        @click="goToDetail(post.id)"
      >
        <div class="card-header">
          <div class="author-avatar">
            <img v-if="resolveAuthorAvatar(post)" :src="resolveAuthorAvatar(post)" :alt="resolveAuthorName(post)" />
            <span v-else>{{ resolveAuthorName(post).charAt(0) || 'U' }}</span>
          </div>
          <div class="author-meta">
            <span class="author-name">{{ resolveAuthorName(post) }}</span>
            <span class="post-time">{{ formatDate(post.created_at) }}</span>
          </div>
        </div>

        <div class="card-content">
          <h3 class="post-title" v-if="getExcerpt(post.content).length > 0">{{ getTitle(post.content) }}</h3>
          <p class="post-text">{{ getBody(post.content) }}</p>

          <div v-if="post.topics && post.topics.length" class="topic-tags">
            <span
              v-for="topic in post.topics"
              :key="topic"
              class="topic-tag"
              @click.stop="goToTopic(topic)"
            >
              ##{{ topic }}##
            </span>
          </div>
          
          <div v-if="post.images && post.images.length" class="image-grid" :class="gridClass(post.images.length)">
            <div 
              v-for="(img, idx) in post.images.slice(0, 9)" 
              :key="idx" 
              class="image-item"
              :style="{ backgroundImage: `url(${img})` }"
              @click.stop="previewImage(img)"
            >
              <div v-if="idx === 8 && post.images.length > 9" class="more-mask">
                +{{ post.images.length - 9 }}
              </div>
            </div>
          </div>
        </div>

        <div class="card-footer">
          <div class="action-item">
            <i class="icon-share"></i>
            <span>分享</span>
          </div>
          <div class="action-item">
            <i class="icon-message"></i>
            <span>{{ post.comments_count || '评论' }}</span>
          </div>
          <div class="action-item">
            <i class="icon-thumb"></i>
            <span>{{ post.likes_count || '点赞' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showCreateModal" class="modal-overlay" @click.self="showCreateModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>发布新帖</h2>
          <button class="close-btn" @click="showCreateModal = false">×</button>
        </div>
        
        <div class="modal-body">
          <div class="form-group">
            <textarea 
              v-model="newPost.content" 
              placeholder="分享你的想法..." 
              class="input-content"
            ></textarea>
          </div>
          
          <div class="form-group">
            <input
              v-model="tempTopic"
              placeholder="添加话题（可选，回车添加）"
              class="input-title"
              @keydown.enter.prevent="addTopic"
            />
            <div class="topic-preview-list" v-if="newPostTopics.length">
              <span
                v-for="topic in newPostTopics"
                :key="topic"
                class="topic-chip"
              >
                ##{{ topic }}##
                <button class="remove-chip" @click="removeTopic(topic)">×</button>
              </span>
            </div>
          </div>

          <div class="form-group">
             <input 
              v-model="tempImageUrl" 
              placeholder="添加图片URL (回车添加)" 
              class="input-title"
              @keydown.enter.prevent="addImage"
            />
            <div class="image-preview-list" v-if="newPost.images && newPost.images.length">
              <div v-for="(img, idx) in newPost.images" :key="idx" class="preview-item">
                <img :src="img" />
                <button class="remove-btn" @click="removeImage(idx)">×</button>
              </div>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button @click="showCreateModal = false" class="cancel-btn">取消</button>
          <button 
            @click="createPost" 
            class="confirm-btn" 
            :disabled="!newPost.content.trim()"
          >
            发布
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { postApi, type Post, type PostCreate } from '@/utils/postApi'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/api'

const props = withDefaults(defineProps<{ isMyPosts?: boolean }>(), { isMyPosts: false })
const router = useRouter()
const userStore = useUserStore()
const posts = ref<Post[]>([])
const loading = ref(false)
const showCreateModal = ref(false)
const newPost = ref<PostCreate>({ content: '', category: 'general', images: [] })
const tempImageUrl = ref('')
const tempTopic = ref('')
const newPostTopics = ref<string[]>([])
const sortBy = ref<'newest' | 'popular'>('newest')
const feedTitle = computed(() => (props.isMyPosts ? '我发布的帖子' : '全部帖子'))
const emptyText = computed(() => (props.isMyPosts ? '暂无已发布帖子' : '暂无帖子，来抢沙发吧！'))
const currentUser = computed(() => userStore.user)

onMounted(() => {
  loadPosts()
})

async function loadPosts() {
  loading.value = true
  try {
    const res = props.isMyPosts
      ? await postApi.getMyPosts({ sort_by: sortBy.value })
      : await postApi.getPosts({ sort_by: sortBy.value })
    posts.value = res.data
  } catch (e) {
    console.error(e)
    ElMessage.error('加载帖子失败')
  } finally {
    loading.value = false
  }
}

function resolveAuthorName(post: Post) {
  if (currentUser.value && post.user_id === currentUser.value.id) {
    return currentUser.value.username || currentUser.value.full_name || currentUser.value.email || post.author_name || '匿名用户'
  }
  return post.author_name || '匿名用户'
}

function resolveAuthorAvatar(post: Post) {
  if (currentUser.value && post.user_id === currentUser.value.id) {
    return currentUser.value.avatar_url || post.author_avatar || ''
  }
  return post.author_avatar || ''
}

function goToDetail(id: number) {
  router.push(`/community/post/${id}`)
}

function goToTopic(title: string) {
  router.push(`/community/topic/${encodeURIComponent(title)}`)
}

function changeSort(type: 'newest' | 'popular') {
  if (sortBy.value === type) return
  sortBy.value = type
  loadPosts()
}

async function createPost() {
  if (!newPost.value.content.trim()) return
  
  try {
    newPost.value.category = 'general'
    const contentWithTopics = appendTopics(newPost.value.content, newPostTopics.value)
    newPost.value.content = contentWithTopics
    await postApi.createPost(newPost.value)
    ElMessage.success('发布成功')
    showCreateModal.value = false
    newPost.value = { content: '', category: 'general', images: [] }
    newPostTopics.value = []
    tempTopic.value = ''
    loadPosts()
  } catch (e) {
    console.error(e)
    ElMessage.error('发布失败，请稍后再试')
  }
}

function addImage() {
  if (tempImageUrl.value) {
    if (!newPost.value.images) newPost.value.images = []
    newPost.value.images.push(tempImageUrl.value)
    tempImageUrl.value = ''
  }
}

function addTopic() {
  const topic = tempTopic.value.trim()
  if (!topic) return
  if (!newPostTopics.value.includes(topic)) {
    newPostTopics.value.push(topic)
  }
  tempTopic.value = ''
}

function removeTopic(topic: string) {
  newPostTopics.value = newPostTopics.value.filter((t) => t !== topic)
}

function removeImage(idx: number) {
  newPost.value.images?.splice(idx, 1)
}

function getExcerpt(content: string) {
  if (!content) return ''
  return content
}

function getTitle(content: string) {
  // Simple heuristic: first line or first 30 chars
  const firstLine = content.split('\n')[0]
  return firstLine.length > 30 ? firstLine.substring(0, 30) + '...' : firstLine
}

function getBody(content: string) {
  const lines = content.split('\n')
  if (lines.length > 1) {
    return lines.slice(1).join('\n').substring(0, 100) + '...'
  }
  return content.length > 30 ? content.substring(30, 130) + '...' : ''
}

function gridClass(count: number) {
  if (count === 1) return 'grid-1'
  if (count === 2) return 'grid-2'
  if (count === 4) return 'grid-2' // 2x2
  return 'grid-3' // 3x3 default
}

function previewImage(url: string) {
  window.open(url, '_blank')
}

function appendTopics(content: string, topics: string[]) {
  if (!topics.length) return content
  const exists = new Set<string>()
  const matches = content.match(/##(.*?)##/g) || []
  for (const m of matches) {
    const t = m.replace(/^##|##$/g, '').trim()
    if (t) exists.add(t)
  }
  const toAdd = topics.filter((t) => !exists.has(t))
  if (!toAdd.length) return content
  const suffix = toAdd.map((t) => `##${t}##`).join(' ')
  const separator = content.endsWith('\n') ? '' : '\n'
  return `${content}${separator}${suffix}`
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 24 * 60 * 60 * 1000) {
    if (diff < 60 * 60 * 1000) {
      const mins = Math.max(1, Math.floor(diff / (60 * 1000)))
      return `${mins}分钟前`
    }
    const hours = Math.floor(diff / (60 * 60 * 1000))
    return `${hours}小时前`
  }
  return date.toLocaleDateString()
}
</script>

<style scoped>
.community-feed {
  width: 100%;
}

/* Header */
.feed-header {
  background: #fff;
  padding: 16px 20px;
  border-radius: 8px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #f4f4f5;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 24px;
}

.feed-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #18181b;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.sort-item {
  cursor: pointer;
  color: #71717a;
  transition: color 0.2s;
}

.sort-item.active {
  color: #3b82f6;
  font-weight: 600;
}

.sort-item:hover {
  color: #3b82f6;
}

.divider {
  color: #e4e4e7;
}

.create-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s;
}

.create-btn:hover {
  background: #2563eb;
}

/* Post Card */
.post-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.post-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #f4f4f5;
  cursor: pointer;
  transition: all 0.2s;
}

.post-card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.author-avatar {
  width: 40px;
  height: 40px;
  background: #f4f4f5;
  border-radius: 4px; /* Square with radius, typical of Tieba */
  display: flex;
  align-items: center;
  justify-content: center;
  color: #52525b;
  font-weight: 600;
  border: 1px solid #e4e4e7;
}
.author-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}

.author-meta {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 14px;
  font-weight: 600;
  color: #27272a;
}

.post-time {
  font-size: 12px;
  color: #a1a1aa;
}

.card-content {
  margin-bottom: 16px;
}

.post-title {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 700;
  color: #18181b;
  line-height: 1.4;
}

.post-text {
  margin: 0;
  font-size: 14px;
  color: #52525b;
  line-height: 1.6;
}

.topic-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.topic-tag {
  font-size: 12px;
  color: #2563eb;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 999px;
  cursor: pointer;
}

.topic-preview-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.topic-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #2563eb;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 999px;
}

.remove-chip {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #94a3b8;
  font-size: 12px;
  padding: 0;
}

/* Image Grid */
.image-grid {
  display: grid;
  gap: 4px;
  margin-top: 12px;
}

.grid-1 {
  grid-template-columns: 1fr;
  max-width: 300px;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
  max-width: 400px;
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
  max-width: 500px;
}

.image-item {
  aspect-ratio: 1;
  background-size: cover;
  background-position: center;
  background-color: #f4f4f5;
  border-radius: 4px;
  position: relative;
}

.more-mask {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 600;
  border-radius: 4px;
}

/* Footer */
.card-footer {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #f4f4f5;
  padding-top: 12px;
  margin-top: 4px;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #71717a;
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 4px;
  transition: background 0.2s;
}

.action-item:hover {
  background: #f4f4f5;
  color: #18181b;
}

/* Icons mock */
.icon-share, .icon-message, .icon-thumb {
  width: 16px;
  height: 16px;
  background-color: currentColor;
  mask-size: contain;
  mask-repeat: no-repeat;
  mask-position: center;
}
/* You can replace these with actual SVGs or icon components */
.icon-share { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpolyline points='16 6 12 2 8 6' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cline x1='12' y1='2' x2='12' y2='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.icon-message { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.icon-thumb { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  width: 90%;
  max-width: 600px;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.modal-header h2 {
  margin: 0;
  font-size: 20px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #71717a;
}

.input-content {
  width: 100%;
  height: 120px;
  padding: 12px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  resize: none;
  font-family: inherit;
  margin-bottom: 16px;
}

.input-title {
  width: 100%;
  padding: 10px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  margin-bottom: 12px;
}

.image-preview-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.preview-item {
  position: relative;
  width: 80px;
  height: 80px;
}

.preview-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}

.remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ef4444;
  color: white;
  border: none;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

.cancel-btn {
  padding: 8px 16px;
  border: 1px solid #e4e4e7;
  background: white;
  border-radius: 6px;
  cursor: pointer;
}

.confirm-btn {
  padding: 8px 24px;
  background: #18181b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
