<template>
  <aside class="right-sidebar">
    <div class="sidebar-card hot-topics">
      <h3 class="card-title">🔥 热门话题</h3>
      <ul class="topic-list">
        <li 
          v-for="(topic, index) in hotTopics" 
          :key="index" 
          class="topic-item"
          @click="goToTopic(topic.title)"
        >
          <span class="rank" :class="{ 'top-3': index < 3 }">{{ index + 1 }}</span>
          <span class="topic-text">{{ formatTopic(topic.title) }}</span>
          <span class="heat">{{ topic.posts_count }}</span>
        </li>
      </ul>
      <div class="more-container">
        <button class="view-more-btn" :disabled="!hasMoreTopics || loadingHot" @click="loadMoreTopics">
          {{ hasMoreTopics ? '查看更多 ↓' : '没有更多了' }}
        </button>
      </div>
    </div>

    <InfoPush />

    <div v-if="isTopicPage" class="sidebar-card related-posts">
      <h3 class="card-title">📖 相关帖子</h3>
      <ul class="related-list">
        <li v-for="(post, index) in relatedPosts" :key="index" class="related-item" @click="goToPost(post.id)">
          <span class="related-text">{{ post.title }}</span>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { postApi, type Topic, type RelatedPost } from '@/utils/postApi'
import InfoPush from '../community/InfoPush.vue'

const router = useRouter()
const route = useRoute()

const isTopicPage = computed(() => {
  return route.path.startsWith('/community/topic/')
})

const hotTopics = ref<Topic[]>([])
const relatedPosts = ref<RelatedPost[]>([])
const hotTopicOffset = ref(0)
const hotTopicLimit = 5
const hotTopicMax = 30
const hasMoreTopics = ref(true)
const loadingHot = ref(false)
const loadingRelated = ref(false)

onMounted(() => {
  loadHotTopics(true)
  loadRelatedPosts()
})

watch(() => route.params.title, () => {
  loadRelatedPosts()
})

async function loadHotTopics(reset = false) {
  if (loadingHot.value) return
  loadingHot.value = true
  try {
    if (reset) {
      hotTopicOffset.value = 0
      hasMoreTopics.value = true
    }
    const remaining = hotTopicMax - hotTopicOffset.value
    const take = Math.min(hotTopicLimit, remaining)
    if (take <= 0) {
      hasMoreTopics.value = false
      return
    }
    const res = await postApi.getHotTopics({ skip: hotTopicOffset.value, limit: take })
    const data = res.data
    if (reset) {
      hotTopics.value = data
    } else {
      hotTopics.value.push(...data)
    }
    hotTopicOffset.value += data.length
    if (data.length < take || hotTopicOffset.value >= hotTopicMax) {
      hasMoreTopics.value = false
    }
  } catch (e) {
    console.error(e)
  } finally {
    loadingHot.value = false
  }
}

async function loadRelatedPosts() {
  if (!isTopicPage.value) {
    relatedPosts.value = []
    return
  }
  if (loadingRelated.value) return
  loadingRelated.value = true
  try {
    const title = decodeURIComponent(route.params.title as string)
    const res = await postApi.getRelatedPosts(title, { limit: 6 })
    relatedPosts.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loadingRelated.value = false
  }
}

function loadMoreTopics() {
  loadHotTopics()
}

const goToTopic = (title: string) => {
  router.push(`/community/topic/${encodeURIComponent(title)}`)
}

const goToPost = (id: number) => {
  router.push(`/community/post/${id}`)
}

function formatTopic(title: string) {
  return title
}
</script>

<style scoped>
.right-sidebar {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sidebar-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #f4f4f5;
}

/* Hot Topics */
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 12px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid #f4f4f5;
}

.topic-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.topic-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
  font-size: 14px;
  cursor: pointer;
}

.topic-item:hover .topic-text {
  color: #3b82f6;
}

.rank {
  width: 20px;
  font-weight: 700;
  color: #9ca3af;
  margin-right: 8px;
  font-style: italic;
}

.rank.top-3 {
  color: #ef4444;
}

.topic-text {
  flex: 1;
  color: #3f3f46;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: 8px;
}

.heat {
  font-size: 12px;
  color: #9ca3af;
}

.more-container {
  margin-top: 12px;
  text-align: center;
  border-top: 1px solid #f4f4f5;
  padding-top: 8px;
}

.view-more-btn {
  background: none;
  border: none;
  font-size: 13px;
  color: #71717a;
  cursor: pointer;
  padding: 4px 8px;
  transition: color 0.2s;
}

.view-more-btn:hover {
  color: #3b82f6;
}

.view-more-btn:disabled {
  color: #cbd5e1;
  cursor: not-allowed;
}

/* Related Posts */
.related-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.related-item {
  padding: 8px 0;
  font-size: 14px;
  cursor: pointer;
  border-bottom: 1px dashed #f4f4f5;
}

.related-item:last-child {
  border-bottom: none;
}

.related-text {
  color: #3f3f46;
  transition: color 0.2s;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-item:hover .related-text {
  color: #3b82f6;
}
</style>
