<template>
  <section class="mb-10">
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">面试日期</th>
              <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">职位</th>
              <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">总分</th>
              <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">领域分数</th>
              <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="(item, index) in records" :key="index" class="hover:bg-gray-50 transition-colors duration-150">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ item.date }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{{ item.position }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {{ item.totalScore }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">
                <div class="flex flex-wrap gap-2">
                  <span v-for="(score, field) in item.fieldScores" :key="field" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {{ field }}: {{ score }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="view-detail-btn" @click="$emit('view-detail', item)">
                  查看详情
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// 定义领域分数类型
interface FieldScores {
  [key: string]: number;
}

// 定义面试记录类型
interface InterviewRecord {
  date: string;
  position: string;
  totalScore: number;
  fieldScores: FieldScores;
}

// 定义组件的props类型
interface InterviewTableProps {
  records: InterviewRecord[];
}

// 接收props
const props = defineProps<InterviewTableProps>();

// 定义事件
const emit = defineEmits<{
  'view-detail': [record: InterviewRecord]
}>();
</script>

<style scoped>
.view-detail-btn {
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  border: none;
  background-color: #000000;
  color: white;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.view-detail-btn:hover {
  background-color: #333333;
  transform: translateY(-1px);
}

.view-detail-btn:active {
  transform: translateY(0);
}
</style>