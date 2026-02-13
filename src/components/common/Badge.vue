<template>
  <span class="badge" :class="{ 'is-hidden': !show }">
    <slot>{{ count }}</slot>
  </span>
</template>

<script setup lang="ts">
interface Props {
  count?: number;
  show?: boolean;
}

withDefaults(defineProps<Props>(), {
  count: 0,
  show: true
});
</script>

<style scoped>
.badge {
  position: absolute;
  top: 4px;
  right: 4px;
  min-width: 12px;
  height: 12px;
  padding: 0 4px;
  background: #ef4444;
  color: #ffffff;
  border-radius: 7px;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  line-height: 1;
  transform: scale(1);
  transition: transform 0.2s ease;
}

.badge.is-hidden {
  display: none;
}
</style>
