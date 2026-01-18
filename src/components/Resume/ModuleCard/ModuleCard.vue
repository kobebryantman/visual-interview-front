<!-- ModuleCard.vue -->
<template>
  <div class="module-card" @click="handleClick">
    <img 
      :src="props.item.image" 
      :alt="props.item.title" 
      class="module-image"
    />
  </div>
</template>

<script setup lang="ts">
export interface ModuleItem {
  id: number;
  title: string;
  image: string;
}

const props = defineProps<{
  item: ModuleItem;
}>();

const emit = defineEmits<{
  click: [item: ModuleItem];
}>();

const handleClick = () => emit("click", props.item);
</script>

<style scoped>
.module-card {
  width: 260px;
  height: 400px;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  transition: all 0.2s ease;
  overflow: hidden;
}

.module-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.module-image {
  width: 100%;
  height: auto;
  border-radius: 4px;
  display: block;
}
</style>