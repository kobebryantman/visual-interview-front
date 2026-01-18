<!-- ModuleCardDemo.vue -->
<template>
  <div class="module-card-container">
    <ModuleCard
      v-for="module in modules"
      :key="module.id"
      :item="module"
      @click="handleCardClick"

    />
  </div>
</template>

<script setup lang="ts">
import ModuleCard, { type ModuleItem } from "./ModuleCard.vue";

const modules: ModuleItem[] = [
  {
    id: 1,
    title: "模块1",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768715347&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:rEBg0rD-W4vbFzPcF-rv4vF4vfI=",
  },
  {
    id: 2,
    title: "模块2",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134141.png?e=1768801629&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:V3UAOGT36cmvqbKiYmLlLgqJXlQ=",
  },
  {
    id: 3,
    title: "模块3",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768801649&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:LEohQ1TjKfXqyjy0pognosAPf_s=",
  },
  {
    id: 4,
    title: "模块4",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134241.png?e=1768801669&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:GrgNUVgu5dXXxDXboo31my0kLGw=",
  },
  {
    id: 1,
    title: "模块1",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768715347&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:rEBg0rD-W4vbFzPcF-rv4vF4vfI=",
  },
  {
    id: 2,
    title: "模块2",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134141.png?e=1768801629&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:V3UAOGT36cmvqbKiYmLlLgqJXlQ=",
  },
  {
    id: 3,
    title: "模块3",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768801649&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:LEohQ1TjKfXqyjy0pognosAPf_s=",
  },
  {
    id: 4,
    title: "模块4",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134241.png?e=1768801669&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:GrgNUVgu5dXXxDXboo31my0kLGw=",
  },
  {
    id: 1,
    title: "模块1",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768715347&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:rEBg0rD-W4vbFzPcF-rv4vF4vfI=",
  },
  {
    id: 2,
    title: "模块2",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134141.png?e=1768801629&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:V3UAOGT36cmvqbKiYmLlLgqJXlQ=",
  },
  {
    id: 3,
    title: "模块3",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768801649&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:LEohQ1TjKfXqyjy0pognosAPf_s=",
  },
  {
    id: 4,
    title: "模块4",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134241.png?e=1768801669&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:GrgNUVgu5dXXxDXboo31my0kLGw=",
  },
  {
    id: 1,
    title: "模块1",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768715347&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:rEBg0rD-W4vbFzPcF-rv4vF4vfI=",
  },
  {
    id: 2,
    title: "模块2",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134141.png?e=1768801629&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:V3UAOGT36cmvqbKiYmLlLgqJXlQ=",
  },
  {
    id: 3,
    title: "模块3",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768801649&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:LEohQ1TjKfXqyjy0pognosAPf_s=",
  },
  {
    id: 4,
    title: "模块4",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134241.png?e=1768801669&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:GrgNUVgu5dXXxDXboo31my0kLGw=",
  },
  {
    id: 1,
    title: "模块1",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768715347&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:rEBg0rD-W4vbFzPcF-rv4vF4vfI=",
  },
  {
    id: 2,
    title: "模块2",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134141.png?e=1768801629&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:V3UAOGT36cmvqbKiYmLlLgqJXlQ=",
  },
  {
    id: 3,
    title: "模块3",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134215.png?e=1768801649&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:LEohQ1TjKfXqyjy0pognosAPf_s=",
  },
  {
    id: 4,
    title: "模块4",
    image:
      "http://t91ooiemv.hn-bkt.clouddn.com/%E7%AE%80%E5%8E%86%E5%9B%BE%E5%83%8F%E5%B0%81%E9%9D%A2/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202026-01-18%20134241.png?e=1768801669&token=4al2Pez1Yl1R0BKOeBaL3t0ebRL3PhiznBZemPm3:GrgNUVgu5dXXxDXboo31my0kLGw=",
  },
];

const handleCardClick = (item: ModuleItem) => {
  console.log("点击了模块:", item.title);
  // 这里可以添加点击后的处理逻辑，比如跳转到详情页等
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
