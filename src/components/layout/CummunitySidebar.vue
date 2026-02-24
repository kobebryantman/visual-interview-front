<template>
  <aside class="sidebar">
    <div class="menu-section">
      <div
        v-for="item in menuItems"
        :key="item.id"
        class="menu-item"
      >
        <div
          class="menu-title"
          :class="{ active: isActive(item.path) }"
          @click="navigate(item.path)"
        >
          <span>{{ item.label }}</span>
        </div>
      </div>
    </div>

    <div class="section-divider"></div>

    <div class="topic-section">
      <div class="section-title">我关注的话题</div>
      <div v-if="loading" class="section-status">加载中...</div>
      <div v-else-if="topics.length === 0" class="section-status">暂无关注话题</div>
      <div
        v-else
        v-for="topic in topics"
        :key="topic.title"
        class="topic-item"
        @click="goToTopic(topic.title)"
      >
        <div class="topic-avatar">{{ topic.title.charAt(0) }}</div>
        <div class="topic-name">{{ topic.title }}</div>
        <div class="topic-count">{{ topic.posts_count }}</div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"
import { useRouter, useRoute } from "vue-router"
import { postApi, type Topic } from "@/utils/postApi"
import { ElMessage } from "element-plus"

const router = useRouter()
const route = useRoute()

const menuItems = [
  { id: 1, label: "返回首页", path: "/dashboard" },
  { id: 2, label: "全部帖子", path: "/community/posts" },
  { id: 3, label: "我发布的帖子", path: "/community/my-posts" },
]
const topics = ref<Topic[]>([])
const loading = ref(false)


const navigate = (path: string) => router.push(path)

const goToTopic = (title: string) => {
  router.push(`/community/topic/${encodeURIComponent(title)}`)
}

async function loadFollowedTopics() {
  loading.value = true
  try {
    const res = await postApi.getFollowedTopics()
    topics.value = res.data
  } catch (e) {
    console.error(e)
    ElMessage.error("加载关注话题失败")
  } finally {
    loading.value = false
  }
}

const onFollowedTopicsUpdated = () => {
  loadFollowedTopics()
}

onMounted(() => {
  loadFollowedTopics()
  window.addEventListener("followed-topics-updated", onFollowedTopicsUpdated)
})

onUnmounted(() => {
  window.removeEventListener("followed-topics-updated", onFollowedTopicsUpdated)
})
const isActive = (path: string) => route.path.startsWith(path)
</script>

<style scoped>
.sidebar {
  background: #fff;
  padding: 16px 0;
  padding: 16px 0;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #f4f4f5;
  display: flex;
  gap: 12px;
  flex-direction: column;
}
.menu-section {
  display: flex;
  flex-direction: column;
}


.menu-item {
  margin-bottom: 4px;
}

.menu-title {
  padding: 12px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #52525b;
  font-size: 14px;
  transition: all 0.2s;
  font-weight: 500;
}

.menu-title:hover {
  background-color: #f4f4f5;
  color: #18181b;
}

.menu-title.active {
  background-color: #f4f4f5;
  color: #18181b;
  border-right: 2px solid #18181b;
  font-weight: 600;
}

.section-divider {
  height: 1px;
  background: #f4f4f5;
  margin: 4px 16px;
}

.topic-section {
  padding: 0 8px 8px 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.section-title {
  font-size: 12px;
  color: #94a3b8;
  padding: 0 16px;
  font-weight: 600;
}

.section-status {
  font-size: 12px;
  color: #94a3b8;
  padding: 0 16px;
}

.topic-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.topic-item:hover {
  background: #f8fafc;
}

.topic-avatar {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: #e2e8f0;
  color: #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}

.topic-name {
  flex: 1;
  font-size: 13px;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.topic-count {
  font-size: 12px;
  color: #94a3b8;
}
</style>
