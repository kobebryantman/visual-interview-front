<template>
  <el-pagination
    background
    layout="prev, pager, next, total"
    :current-page="page"
    :page-size="PAGE_SIZE"
    :total="total"
    @current-change="handleChange"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { PaginationProps } from 'element-plus'

/* ========== 类型 ========== */
export interface PageRange {
  start: number
  end: number
}

const props = defineProps<{
  total: number // 总条数
}>()

const emit = defineEmits<{
  (e: 'page-change', range: PageRange): void
}>()

/* ========== 常量 ========== */
const PAGE_SIZE = 20 // 固定 20 条/页

/* ========== 状态 ========== */
const page = ref<number>(1) // 当前页（1 起）

/* ========== 计算 ========== */
const start = computed(() => (page.value - 1) * PAGE_SIZE + 1)
const end = computed(() => Math.min(page.value * PAGE_SIZE, props.total))

/* ========== 事件 ========== */
function handleChange(newPage: number) {
  if (newPage === page.value) return // 同页点击，不重复触发
  page.value = newPage
  emit('page-change', { start: start.value, end: end.value })
}

/* ========== 初始化 ========== */
watch(
  () => props.total,
  () => emit('page-change', { start: start.value, end: end.value }),
  { immediate: true }
)
</script>