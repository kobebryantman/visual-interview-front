<template>
  <div class="pagination-wrapper">
    <div class="pagination-container">
      <!-- 上一页 -->
      <button 
        class="pagination-btn prev-btn" 
        :class="{ disabled: currentPage <= 1 }"
        @click="handlePrev"
        :disabled="currentPage <= 1"
      >
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <!-- 页码按钮 -->
      <div class="page-numbers">
        <!-- 第一页 -->
        <button 
          v-if="shouldShowFirst" 
          class="page-btn" 
          @click="handlePageClick(1)"
        >
          <span class="btn-text">1</span>
        </button>
        
        <!-- 省略号 -->
        <span v-if="shouldShowLeftEllipsis" class="ellipsis">...</span>

        <!-- 中间页码 -->
        <button 
          v-for="page in visiblePages" 
          :key="page"
          class="page-btn"
          :class="{ active: page === currentPage }"
          @click="handlePageClick(page)"
        >
          <span class="btn-text">{{ page }}</span>
        </button>

        <!-- 省略号 -->
        <span v-if="shouldShowRightEllipsis" class="ellipsis">...</span>

        <!-- 最后一页 -->
        <button 
          v-if="shouldShowLast" 
          class="page-btn" 
          @click="handlePageClick(totalPages)"
        >
          <span class="btn-text">{{ totalPages }}</span>
        </button>
      </div>

      <!-- 下一页 -->
      <button 
        class="pagination-btn next-btn" 
        :class="{ disabled: currentPage >= totalPages }"
        @click="handleNext"
        :disabled="currentPage >= totalPages"
      >
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      <!-- 快速跳转 -->
      <div class="quick-jump">
        <input 
          v-model.number="jumpPage"
          type="number"
          class="jump-input"
          min="1"
          :max="totalPages"
          @keyup.enter="handleJump"
          placeholder="页码"
        />
        <button class="jump-btn" @click="handleJump">跳转</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export interface PageRange {
  start: number
  end: number
}

const props = defineProps<{
  total: number // 总条数
  pageSize?: number // 每页条数，默认20
}>()
const emit = defineEmits<{
  (e: 'page-change', range: PageRange): void
}>()
/* ========== 常量 ========== */
const PAGE_SIZE = props.pageSize || 20
const VISIBLE_PAGES = 7 // 可见页码数量

/* ========== 状态 ========== */
const currentPage = ref<number>(1)
const jumpPage = ref<number>(1)

/* ========== 计算 ========== */
const totalPages = computed(() => Math.ceil(props.total / PAGE_SIZE))

const start = computed(() => (currentPage.value - 1) * PAGE_SIZE + 1)
const end = computed(() => Math.min(currentPage.value * PAGE_SIZE, props.total))

// 可见页码范围
const visiblePages = computed(() => {
  const pages: number[] = []
  let startPage = Math.max(1, currentPage.value - Math.floor(VISIBLE_PAGES / 2))
  const endPage = Math.min(totalPages.value, startPage + VISIBLE_PAGES - 1)
  
  if (endPage - startPage + 1 < VISIBLE_PAGES) {
    startPage = Math.max(1, endPage - VISIBLE_PAGES + 1)
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }
  
  return pages
})

const shouldShowFirst = computed(() => {
  const firstVisiblePage = visiblePages.value[0];
  return firstVisiblePage !== undefined && firstVisiblePage > 1;
});

// 是否显示最后一页
const shouldShowLast = computed(() => {
  const lastVisiblePage = visiblePages.value[visiblePages.value.length - 1];
  return lastVisiblePage !== undefined && lastVisiblePage < totalPages.value;
});

// 是否显示左侧省略号
const shouldShowLeftEllipsis = computed(() => {
  const firstVisiblePage = visiblePages.value[0];
  return firstVisiblePage !== undefined && firstVisiblePage > 2;
});

// 是否显示右侧省略号
const shouldShowRightEllipsis = computed(() => {
  const lastVisiblePage = visiblePages.value[visiblePages.value.length - 1];
  return lastVisiblePage !== undefined && lastVisiblePage < totalPages.value - 1;
});
/* ========== 事件 ========== */
function handlePageClick(page: number) {
  if (page === currentPage.value) return
  currentPage.value = page
  emitPageChange()
}

function handlePrev() {
  if (currentPage.value > 1) {
    currentPage.value--
    emitPageChange()
  }
}

function handleNext() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    emitPageChange()
  }
}

function handleJump() {
  const page = Math.max(1, Math.min(jumpPage.value, totalPages.value))
  if (page !== currentPage.value) {
    currentPage.value = page
    emitPageChange()
  }
  jumpPage.value = currentPage.value
}

function emitPageChange() {
  emit('page-change', { start: start.value, end: end.value })
}
</script>

<style scoped>
.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 12px 0;
  width: 100%;
  background: rgba(244, 244, 245, 0.95); /* Zinc-100 with opacity */
  backdrop-filter: blur(8px);
  border-top: 1px solid #e4e4e7;
}

.pagination-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: #ffffff;
  border: 1px solid #e4e4e7; /* Zinc-200 */
  border-radius: 4px;
  color: #18181b; /* Zinc-900 */
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 0;
}

.pagination-btn:hover:not(.disabled) {
  background: #f4f4f5; /* Zinc-100 */
  border-color: #d4d4d8; /* Zinc-300 */
  color: #000000;
  transform: none;
  box-shadow: none;
}

.pagination-btn:active:not(.disabled) {
  background: #e4e4e7; /* Zinc-200 */
  transform: none;
}

.pagination-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #f4f4f5;
  color: #a1a1aa; /* Zinc-400 */
  border-color: #e4e4e7;
}

.btn-icon {
  width: 16px;
  height: 16px;
  stroke-width: 2;
}

.page-numbers {
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-btn {
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  color: #18181b;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.page-btn:hover {
  background: #f4f4f5;
  border-color: #d4d4d8;
  color: #000000;
  transform: none;
  box-shadow: none;
}

.page-btn.active {
  background: #18181b; /* Zinc-900 */
  border-color: #18181b;
  color: #ffffff;
  font-weight: 600;
  box-shadow: none;
}

.page-btn:active {
  transform: none;
}

.btn-text {
  line-height: 1;
}

.page-btn.active .btn-text {
  color: #ffffff;
}

.ellipsis {
  padding: 0 4px;
  font-size: 14px;
  color: #71717a; /* Zinc-500 */
  font-weight: normal;
  user-select: none;
  line-height: 32px;
}

.quick-jump {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #e4e4e7;
  height: 24px;
}

.jump-input {
  width: 48px;
  height: 32px;
  text-align: center;
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 4px;
  font-size: 14px;
  color: #18181b;
  outline: none;
  transition: all 0.2s ease;
  font-family: 'Inter', sans-serif;
  box-shadow: none;
}

.jump-input:focus {
  border-color: #18181b;
  box-shadow: 0 0 0 1px #18181b;
}

.jump-input::placeholder {
  color: #a1a1aa;
}

/* 隐藏数字输入框的箭头 */
.jump-input::-webkit-outer-spin-button,
.jump-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.jump-btn {
  height: 32px;
  padding: 0 12px;
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #18181b;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Inter', sans-serif;
  box-shadow: none;
}

.jump-btn:hover {
  background: #f4f4f5;
  border-color: #d4d4d8;
  color: #000000;
}

.jump-btn:active {
  background: #e4e4e7;
}
</style>