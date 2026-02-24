<template>
  <div class="detail-container">
    <div v-if="loading" class="loading-state">
      Loading...
    </div>
    
    <div v-else-if="post" class="post-content-wrapper">
      <div class="nav-bar">
        <button class="back-btn" @click="$router.back()">
          ← 返回列表
        </button>
      </div>

      <div class="post-header">
        
        <div class="author-info">
          <div class="avatar">
            <img v-if="authorAvatar" :src="authorAvatar" :alt="authorName" />
            <span v-else>{{ authorName.charAt(0) || 'U' }}</span>
          </div>
          <div class="info-text">
            <span class="name">{{ authorName }}</span>
            <span class="meta">
              发布于 {{ formatDate(post.created_at) }} · 
              {{ post.views_count }} 阅读
            </span>
          </div>
        </div>
      </div>

      <div v-if="post.topics && post.topics.length" class="topic-tags">
        <span
          v-for="topic in post.topics"
          :key="topic"
          class="topic-tag"
          @click="goToTopic(topic)"
        >
          ##{{ topic }}##
        </span>
      </div>

      <div v-if="relatedTopics.length" class="related-topics">
        <div class="related-title">相关话题</div>
        <div class="related-tags">
          <span
            v-for="topic in relatedTopics"
            :key="topic.title"
            class="related-tag"
            @click="goToTopic(topic.title)"
          >
            ##{{ topic.title }}##
          </span>
        </div>
      </div>

      <div class="post-body">
        <div class="text-content">{{ post.content }}</div>
        
        <div v-if="post.images && post.images.length" class="image-gallery">
          <img 
            v-for="(img, idx) in post.images" 
            :key="idx" 
            :src="img" 
            class="gallery-image"
            alt="Post image"
          />
        </div>
      </div>

      <div class="comments-section-wrapper">
        <div class="section-title">
          <h3>全部评论 ({{ post.comments_count }})</h3>
        </div>
        <Comments entityType="post" :entityId="post.id" @count="updateCommentCount" />
      </div>
    </div>
    
    <div v-else class="error-state">
      帖子不存在或已被删除
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { postApi, type Post, type Topic } from '@/utils/postApi'
import Comments from '@/components/community/Comments.vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/api'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const post = ref<Post | null>(null)
const loading = ref(true)
const relatedTopics = ref<Topic[]>([])
const authorName = computed(() => {
  if (!post.value) return '匿名用户'
  const currentUser = userStore.user
  if (currentUser && post.value.user_id === currentUser.id) {
    return currentUser.username || currentUser.full_name || currentUser.email || post.value.author_name || '匿名用户'
  }
  return post.value.author_name || '匿名用户'
})
const authorAvatar = computed(() => {
  if (!post.value) return ''
  const currentUser = userStore.user
  if (currentUser && post.value.user_id === currentUser.id) {
    return currentUser.avatar_url || post.value.author_avatar || ''
  }
  return post.value.author_avatar || ''
})

onMounted(async () => {
  const id = Number(route.params.id)
  if (id) {
    await loadPost(id)
  }
})

watch(() => route.params.id, async (value) => {
  const id = Number(value)
  if (id) {
    await loadPost(id)
  }
})

async function loadPost(id: number) {
  loading.value = true
  try {
    const res = await postApi.getPost(id)
    post.value = res.data
    await loadRelatedTopics(id)
  } catch (e) {
    console.error(e)
    ElMessage.error('加载帖子详情失败')
  } finally {
    loading.value = false
  }
}

async function loadRelatedTopics(id: number) {
  try {
    const res = await postApi.getPostRelatedTopics(id, { limit: 8 })
    relatedTopics.value = res.data
  } catch (e) {
    console.error(e)
  }
}

function updateCommentCount(count: number) {
  if (post.value) {
    post.value.comments_count = count
  }
}

function goToTopic(title: string) {
  router.push(`/community/topic/${encodeURIComponent(title)}`)
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString()
}
</script>

<style scoped>
.detail-container {
  width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.nav-bar {
  margin-bottom: 24px;
}

.back-btn {
  background: transparent;
  border: none;
  color: #71717a;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  transition: color 0.2s;
}

.back-btn:hover {
  color: #18181b;
}

.post-content-wrapper {
  background: #fff;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.post-title {
  font-size: 28px;
  font-weight: 700;
  color: #18181b;
  margin: 0 0 24px 0;
  line-height: 1.3;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 24px;
  border-bottom: 1px solid #f4f4f5;
  margin-bottom: 24px;
}

.topic-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 24px 0;
}

.topic-tag {
  font-size: 12px;
  color: #2563eb;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 999px;
  cursor: pointer;
}

.related-topics {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin: 0 0 24px 0;
}

.related-title {
  font-size: 14px;
  font-weight: 600;
  color: #18181b;
}

.related-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.related-tag {
  font-size: 12px;
  color: #2563eb;
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 999px;
  cursor: pointer;
}

.avatar {
  width: 40px;
  height: 40px;
  background: #f4f4f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #52525b;
  font-weight: 600;
  border: 1px solid #e4e4e7;
}
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.info-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.name {
  font-weight: 500;
  color: #18181b;
  font-size: 15px;
}

.meta {
  color: #a1a1aa;
  font-size: 13px;
}

.post-body {
  font-size: 16px;
  line-height: 1.7;
  color: #3f3f46;
  margin-bottom: 40px;
}

.text-content {
  white-space: pre-wrap;
  margin-bottom: 24px;
}

.gallery-image {
  max-width: 100%;
  border-radius: 8px;
  margin-bottom: 16px;
  border: 1px solid #e4e4e7;
}

.comments-section-wrapper {
  border-top: 1px solid #f4f4f5;
  padding-top: 32px;
}

.section-title h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 24px 0;
  color: #18181b;
}
</style>
