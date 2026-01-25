<script setup lang="ts"></script>
<template>
  <div class="app-container"><router-view /></div>
</template>

<style scoped>
.app-container{
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  margin: 0;
  position: absolute;
}
</style>

<style>
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #000000;
  border-radius: 0;
}

::-webkit-scrollbar-thumb:hover {
  background: #1a1a1a;
}

::-webkit-scrollbar-thumb:active {
  background: #000000;
}

::-webkit-scrollbar-corner {
  background: transparent;
}
</style>
