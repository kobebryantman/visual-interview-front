<template>
  <div class="community-container">
    <div class="main-column">
      <!-- 顶部操作栏 -->
      <div class="action-bar">
        <h2 class="page-title">全部讨论</h2>
        <div class="action-right">
          <div class="sort-tabs">
            <button 
              class="sort-btn" 
              :class="{ active: sortBy === 'newest' }"
              @click="changeSort('newest')"
            >最新</button>
            <button 
              class="sort-btn" 
              :class="{ active: sortBy === 'popular' }"
              @click="changeSort('popular')"
            >最热</button>
          </div>
          <button class="create-btn" @click="showCreateModal = true">
            <span class="icon">+</span> 发布帖子
          </button>
        </div>
      </div>

      <!-- 帖子列表 -->
      <div class="post-list" v-loading="loading">
        <div v-if="posts.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📝</div>
          <p>暂无帖子，来发布第一条吧！</p>
        </div>

        <div 
          v-for="post in posts" 
          :key="post.id" 
          class="post-card"
          @click="goToDetail(post.id)"
        >
          <div class="post-content-wrapper">
            <p class="post-excerpt">
              <span v-if="post.is_pinned" class="pinned-tag">置顶</span>
              {{ getExcerpt(post.content) }}
            </p>
            
            <!-- 图片预览 grid (最多3张) -->
            <div v-if="post.images && post.images.length" class="image-grid">
              <div 
                v-for="(img, idx) in post.images.slice(0, 3)" 
                :key="idx" 
                class="image-item"
                :style="{ backgroundImage: `url(${img})` }"
              ></div>
              <div v-if="post.images.length > 3" class="more-images">
                +{{ post.images.length - 3 }}
              </div>
            </div>

            <div class="post-meta">
              <div class="meta-left">
                <span class="author">
                  <span class="avatar-small">{{ post.author_name?.charAt(0) || 'U' }}</span>
                  {{ post.author_name || '匿名用户' }}
                </span>
                <span class="divider">·</span>
                <span class="time">{{ formatDate(post.created_at) }}</span>
              </div>
              
              <div class="meta-right">
                <span class="stat-item">
                  <i class="icon-eye"></i> {{ post.views_count }}
                </span>
                <span class="stat-item">
                  <i class="icon-message"></i> {{ post.comments_count }}
                </span>
                <span class="stat-item">
                  <i class="icon-heart"></i> {{ post.likes_count }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 发帖弹窗 -->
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { postApi, type Post, type PostCreate } from '@/utils/postApi'
import { ElMessage } from 'element-plus'

const router = useRouter()
const posts = ref<Post[]>([])
const loading = ref(false)
const showCreateModal = ref(false)
const newPost = ref<PostCreate>({ content: '', category: 'general', images: [] })
const tempImageUrl = ref('')
const sortBy = ref<'newest' | 'popular'>('newest')

onMounted(() => {
  loadPosts()
})

async function loadPosts() {
  loading.value = true
  try {
    const res = await postApi.getPosts({ sort_by: sortBy.value })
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

function changeSort(type: 'newest' | 'popular') {
  if (sortBy.value === type) return
  sortBy.value = type
  loadPosts()
}

async function createPost() {
  if (!newPost.value.content.trim()) return
  
  try {
    // 默认为 general
    newPost.value.category = 'general'
    await postApi.createPost(newPost.value)
    ElMessage.success('发布成功')
    showCreateModal.value = false
    newPost.value = { content: '', category: 'general', images: [] }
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

function removeImage(idx: number) {
  newPost.value.images?.splice(idx, 1)
}

function getExcerpt(content: string) {
  if (!content) return ''
  return content.length > 150 ? content.substring(0, 150) + '...' : content
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  // Less than 24 hours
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
.community-container {
  width: 100%;
  margin: 0;
  padding: 32px;
  box-sizing: border-box;
}

/* Action Bar */
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding: 0 8px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #18181b;
  margin: 0;
  letter-spacing: -0.5px;
}

.action-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sort-tabs {
  display: flex;
  background: #f4f4f5;
  padding: 4px;
  border-radius: 8px;
}

.sort-btn {
  padding: 6px 16px;
  border: none;
  background: transparent;
  color: #71717a;
  font-size: 14px;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s;
  font-weight: 500;
}

.sort-btn:hover {
  color: #18181b;
}

.sort-btn.active {
  background: #fff;
  color: #18181b;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.create-btn {
  background: #18181b;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.create-btn:hover {
  background: #27272a;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

/* Post List */
.post-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.post-card {
  background: rgba(255, 255, 255, 0.8); /* Slightly transparent */
  backdrop-filter: blur(12px); /* Glassmorphism */
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
}

.post-card:hover {
  background: rgba(255, 255, 255, 0.95);
  border-color: #e4e4e7;
  box-shadow: 0 12px 24px -8px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.post-excerpt {
  color: #3f3f46;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pinned-tag {
  background: #fff1f2;
  color: #e11d48;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  margin-right: 8px;
  display: inline-block;
  vertical-align: middle;
}

.image-grid {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.image-item {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  border: 1px solid #f4f4f5;
  transition: transform 0.2s;
}

.image-item:hover {
  transform: scale(1.02);
}

.more-images {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  background: #f4f4f5;
  color: #71717a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 18px;
  border: 1px solid #e4e4e7;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #f4f4f5;
  color: #a1a1aa;
  font-size: 13px;
}

.meta-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #52525b;
  font-weight: 500;
}

.avatar-small {
  width: 24px;
  height: 24px;
  background: #f4f4f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #71717a;
  border: 1px solid #e4e4e7;
}

.divider {
  color: #e4e4e7;
}

.meta-right {
  display: flex;
  gap: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.2s;
}

.stat-item:hover {
  color: #71717a;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 80px 0;
  color: #a1a1aa;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
  opacity: 0.5;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(8px);
}

.modal-content {
  background: #fff;
  width: 640px;
  max-width: 90%;
  border-radius: 24px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalIn {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.modal-header {
  padding: 24px 32px;
  border-bottom: 1px solid #f4f4f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #18181b;
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 28px;
  color: #a1a1aa;
  cursor: pointer;
  line-height: 1;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #18181b;
}

.modal-body {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-title {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  outline: none;
  transition: all 0.2s;
  background: #f8fafc;
}

.input-title:focus {
  border-color: #18181b;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(24, 24, 27, 0.1);
}

.input-category {
  padding: 10px 16px;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  outline: none;
  background: #fff;
}

.input-content {
  width: 100%;
  height: 240px;
  padding: 16px;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  resize: vertical;
  font-family: inherit;
  font-size: 16px;
  outline: none;
  transition: all 0.2s;
  background: #f8fafc;
  line-height: 1.6;
}

.input-content:focus {
  border-color: #18181b;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(24, 24, 27, 0.1);
}

.modal-footer {
  padding: 24px 32px;
  border-top: 1px solid #f4f4f5;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  background: #fff;
}

.cancel-btn {
  padding: 10px 24px;
  border: 1px solid #e4e4e7;
  background: white;
  border-radius: 9999px;
  cursor: pointer;
  color: #52525b;
  font-weight: 500;
  transition: all 0.2s;
}

.cancel-btn:hover {
  background: #f4f4f5;
}

.confirm-btn {
  padding: 10px 32px;
  background: #18181b;
  color: white;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.confirm-btn:hover {
  background: #27272a;
  transform: translateY(-1px);
}

.confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.image-preview-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 12px;
}

.preview-item {
  position: relative;
  width: 100px;
  height: 100px;
}

.preview-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e4e4e7;
}

.remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 24px;
  height: 24px;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  border: 2px solid #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.remove-btn:hover {
  transform: scale(1.1);
}
</style>
