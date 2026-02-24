<template>
  <div class="community-feed">
    <div class="feed-header">
      <div class="header-left">
        <h2 class="feed-title">我发布的帖子</h2>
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
    </div>

    <div class="post-list" v-loading="loading">
      <div v-if="posts.length === 0 && !loading" class="empty-state">
        <div class="empty-icon">📝</div>
        <p>你还没有发布过帖子，快去分享吧！</p>
      </div>

      <div 
        v-for="post in posts" 
        :key="post.id" 
        class="post-card"
        @click="goToDetail(post.id)"
      >
        <div class="card-header">
          <img 
            v-if="post.author_avatar" 
            :src="post.author_avatar" 
            class="author-avatar-img"
          />
          <div v-else class="author-avatar">{{ post.author_name?.charAt(0) || 'U' }}</div>
          <div class="author-meta">
            <span class="author-name">{{ post.author_name || '匿名用户' }}</span>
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { postApi, type Post } from '@/utils/postApi'
import { useUserStore } from '@/stores/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const posts = ref<Post[]>([])
const loading = ref(false)
const sortBy = ref<'newest' | 'popular'>('newest')

onMounted(() => {
  loadPosts()
})

async function loadPosts() {
  if (!userStore.user?.id) {
    ElMessage.warning('请先登录')
    return
  }
  
  loading.value = true
  try {
    const res = await postApi.getPosts({ 
      sort_by: sortBy.value,
      author_id: userStore.user.id
    })
    posts.value = res.data
  } catch (e) {
    console.error(e)
    ElMessage.error('加载帖子失败')
  } finally {
    loading.value = false
  }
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

function getExcerpt(content: string) {
  if (!content) return ''
  return content
}

function getTitle(content: string) {
  const firstLine = content.split('\n')[0] ?? ''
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
  if (count === 4) return 'grid-2'
  return 'grid-3'
}

function previewImage(url: string) {
  window.open(url, '_blank')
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
  width: 32px;
  text-align: center;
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
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #52525b;
  font-weight: 600;
  border: 1px solid #e4e4e7;
}

.author-avatar-img {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
  border: 1px solid #e4e4e7;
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
.icon-share { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpolyline points='16 6 12 2 8 6' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cline x1='12' y1='2' x2='12' y2='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.icon-message { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.icon-thumb { mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  color: #a1a1aa;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}
</style>
