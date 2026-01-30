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
  padding: 20px 0;
}

.pagination-container {
  display: flex;
  align-items: center;
  gap: 1px;
  background: #ffffff;
  border-radius: 8px;
  padding: 4px;
  box-shadow: 
    0 4px 20px rgba(0, 0, 0, 0.08),
    0 1px 3px rgba(0, 0, 0, 0.05),
    inset 0 1px 2px rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
}

.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 32px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.05),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
}

.pagination-btn:hover:not(.disabled) {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.15);
  color: #333;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.1),
    0 1px 3px rgba(0, 0, 0, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.95);
  transform: translateY(-1px);
}

.pagination-btn:active:not(.disabled) {
  background: #f8f8f8;
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    inset 0 1px 2px rgba(0, 0, 0, 0.03);
  transform: translateY(0);
}

.pagination-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: rgba(245, 245, 245, 0.8);
  color: #999;
  box-shadow: none;
}

.btn-icon {
  width: 14px;
  height: 14px;
  stroke-width: 2;
}

.page-numbers {
  display: flex;
  align-items: center;
  gap: 1px;
}

.page-btn {
  width: 36px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.05),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
  position: relative;
  overflow: hidden;
}

.page-btn:hover {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.15);
  color: #333;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.1),
    0 1px 3px rgba(0, 0, 0, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.95);
  transform: translateY(-1px);
}

.page-btn.active {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.2);
  color: #333;
  font-weight: 600;
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    0 1px 2px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.page-btn:active {
  background: #f8f8f8;
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    inset 0 1px 2px rgba(0, 0, 0, 0.03);
  transform: translateY(0);
}

.btn-text {
  position: relative;
  z-index: 2;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-btn:hover .btn-text {
  color: #333;
  font-weight: 500;
}

.page-btn.active .btn-text {
  color: #333;
  font-weight: 600;
}

.ellipsis {
  padding: 0 8px;
  font-size: 14px;
  color: #999;
  font-weight: bold;
  user-select: none;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

.quick-jump {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 8px;
  padding-left: 8px;
  border-left: 1px solid rgba(0, 0, 0, 0.08);
}

.jump-input {
  width: 50px;
  height: 28px;
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 12px;
  color: #666;
  outline: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  box-shadow: 
    inset 0 1px 2px rgba(0, 0, 0, 0.05),
    0 1px 1px rgba(255, 255, 255, 0.9);
}

.jump-input:focus {
  border-color: rgba(0, 0, 0, 0.15);
  background: #ffffff;
  color: #333;
  box-shadow: 
    0 0 0 2px rgba(0, 0, 0, 0.05),
    inset 0 1px 2px rgba(0, 0, 0, 0.05);
}

.jump-input::placeholder {
  color: #aaa;
}

.jump-btn {
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #666;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.05),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
}

.jump-btn:hover {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.15);
  color: #333;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.1),
    0 1px 3px rgba(0, 0, 0, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.95);
  transform: translateY(-1px);
}

.jump-btn:active {
  background: #f8f8f8;
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    inset 0 1px 2px rgba(0, 0, 0, 0.03);
  transform: translateY(0);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .pagination-container {
    flex-wrap: wrap;
    gap: 2px;
    padding: 4px;
  }
  
  .page-numbers {
    order: -1;
    width: 100%;
    justify-content: center;
    gap: 2px;
    margin-bottom: 8px;
  }
  
  .quick-jump {
    margin-left: 0;
    padding-left: 0;
    border-left: none;
    width: 100%;
    justify-content: center;
    gap: 6px;
  }
  
  .jump-input {
    width: 60px;
  }
}

@media (max-width: 480px) {
  .page-btn,
  .pagination-btn {
    width: 32px;
    height: 28px;
    font-size: 12px;
  }
  
  .ellipsis {
    padding: 0 4px;
    font-size: 12px;
  }
  
  .jump-input {
    width: 50px;
  }
}
</style>