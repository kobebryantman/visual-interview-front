<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isLoading = ref(false)
const displayPage = ref(true)

watch(() => route.path, () => {
  displayPage.value = false
  isLoading.value = true
  setTimeout(() => {
    displayPage.value = true
    setTimeout(() => {
      isLoading.value = false
    }, 400)
  }, 600)
})
</script>

<template>
  <div class="app-container">
    <!-- Page Loading -->
    <Transition name="loading-fade">
      <div v-if="isLoading" class="page-loading">
        <div class="loading-content">
          <!-- Animated Logo SVG -->
          <svg class="logo-icon" viewBox="0 0 80 80" width="80" height="80">
            <!-- Background circle -->
            <circle cx="40" cy="40" r="35" fill="none" stroke="#e5e5e5" stroke-width="2"/>
            <!-- Animated arc -->
            <circle cx="40" cy="40" r="35" fill="none" stroke="#1a1a1a" stroke-width="2"
              stroke-dasharray="55 165" stroke-linecap="round">
              <animateTransform attributeName="transform" type="rotate"
                values="0 40 40;360 40 40" dur="1s" repeatCount="indefinite"/>
            </circle>
            <!-- Center V -->
            <path d="M28 28 L40 52 L52 28" fill="none" stroke="#1a1a1a"
              stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>

          <!-- Loading dots -->
          <div class="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Page Content -->
    <Transition name="page-slide" mode="out-in">
      <div v-if="displayPage" :key="route.path" class="page-wrapper">
        <router-view />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.app-container {
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  margin: 0;
  position: absolute;
  overflow: hidden;
}

.page-wrapper {
  height: 100%;
  width: 100%;
}

/* Page Loading */
.page-loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.logo-icon {
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.06));
}

.loading-dots {
  display: flex;
  gap: 6px;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: #1a1a1a;
  border-radius: 50%;
  animation: dotPulse 1.2s ease-in-out infinite;
}

.loading-dots span:nth-child(2) { animation-delay: 0.15s; }
.loading-dots span:nth-child(3) { animation-delay: 0.3s; }

@keyframes dotPulse {
  0%, 100% { transform: scale(0.8); opacity: 0.4; }
  50% { transform: scale(1); opacity: 1; }
}

/* Page Transitions */
.page-slide-enter-active {
  animation: slideIn 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-slide-leave-active {
  animation: slideOut 0.3s ease-in;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideOut {
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-10px); }
}

.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.35s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>

<style>
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #000; border-radius: 0; }
::-webkit-scrollbar-thumb:hover { background: #1a1a1a; }
::-webkit-scrollbar-thumb:active { background: #000; }
::-webkit-scrollbar-corner { background: transparent; }
</style>
