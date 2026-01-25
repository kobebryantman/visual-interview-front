<template>
  <div class="user-management-view">
    <UserList />
  </div>
</template>

<script setup lang="ts">
import UserList from '@/components/admin/UserList.vue';
</script>

<style scoped>
.user-management-view {
  height: 100%;
  overflow: auto;
}
</style>