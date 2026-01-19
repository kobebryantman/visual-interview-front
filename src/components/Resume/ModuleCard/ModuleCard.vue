<!-- ModuleCard.vue -->
<template>
  <div class="module-card" @click="handleClick">
    <div class="button-container">
      <button class="use-button">使用此模板</button>
      <button class="use-button">使用此模板</button>
    </div>
    <img :src="props.item.image" :alt="props.item.title" class="module-image" />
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
  position: relative;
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
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  border-radius: 4px;
}

.button-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}

.use-button {
  z-index: 10;
  height: 50px;
  visibility: hidden;
}

.module-card:hover .use-button {
  visibility: visible;
  background-color: rgba(255, 65, 65, 0.6);
  color: black;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;
  margin-top: 20px;
  transition: all 0.2s ease;
}
</style>
