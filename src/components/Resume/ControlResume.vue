<template>
  <div class="resume-preview">
    <RemoteTemplateLoader
      v-if="templateUrl && resumeInfo"
      :url="templateUrl"
      :info="resumeInfo"
    />
    <div v-else class="empty-template-placeholder">未找到模板或数据</div>
  </div>

</template>


<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { api } from "@/utils/user"
import { useUserStore } from '@/stores/api'
import RemoteTemplateLoader from '@/components/resume/ResumeGenerater/RemoteTemplateLoader.vue'
import type { ResumeInfo } from '@/components/resume/ResumeGenerater/types'

interface ResumeDetail {
  id: number
  user_id: number
  template_id: number | null
  resume_name: string
  resume_data: string
  created_at: string
  updated_at: string
  is_default: boolean
}

const route = useRoute()
const userStore = useUserStore()
const resumeId = computed(() => {
  const id = Number(route.query.id)
  return Number.isNaN(id) ? null : id
})

const resumeInfo = ref<ResumeInfo | null>(null)
const templateUrl = ref<string | null>(null)

onMounted(async () => {
  if (!resumeId.value) return
  try {
    const resumeResponse = await api.get(`/resumes/${resumeId.value}`, {
      headers: { Authorization: "Bearer " + userStore.token }
    })
    const resumeDetail = resumeResponse.data as ResumeDetail
    resumeInfo.value = parseResumeInfo(resumeDetail.resume_data)
    templateUrl.value = null
    if (resumeDetail.template_id) {
      const templateResponse = await api.get(`/resume-templates/${resumeDetail.template_id}`)
      templateUrl.value = templateResponse.data?.template_url || null
    }
  } catch (error) {
    console.error('加载简历失败:', error)
  }
})

function parseResumeInfo(data: string): ResumeInfo | null {
  if (!data) return null
  try {
    return JSON.parse(data) as ResumeInfo
  } catch {
    return null
  }
}
</script>


<style scoped>
.charts-section {
  margin: 40px 0;
  padding: 20px;
  background-color: #f9fafb;
  border-radius: 12px;
}

.resume-preview {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  padding: 16px;
  min-height: 320px;
}

.empty-template-placeholder {
  height: 100%;
  min-height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  font-size: 14px;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
  text-align: center;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.chart-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 400px;
}

@media (max-width: 768px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .chart-card {
    height: 300px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .charts-section {
    padding: 16px;
  }
}
</style>
