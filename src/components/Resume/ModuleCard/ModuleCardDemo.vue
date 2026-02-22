<template>
  <div class="module-card-container">
    <ModuleCard
      v-for="module in props.list"
      :key="module.id"
      :item="module"
      @click="handleCardClick"
    />
  </div>
</template>

<script setup lang="ts">
import ModuleCard, { type ModuleItem } from "./ModuleCard.vue";

const props = defineProps<{
  list: ModuleItem[];
}>();

const emit = defineEmits<{
  (e: "click", item: ModuleItem): void;
}>();

const handleCardClick = (item: ModuleItem) => {
  emit("click", item);
};
</script>

<style scoped>
.module-card-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
</style>
