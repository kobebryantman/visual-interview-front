<template>
  <svg :width="width" :height="height" class="w-full h-full">
    <!-- 背景网格 -->
    <g v-for="(y, idx) in yTicks" :key="idx">
      <line
        :x1="0"
        :y1="y"
        :x2="width"
        :y2="y"
        stroke="#eee"
        stroke-width="1"
      />
    </g>

    <!-- 折线 -->
    <polyline
      :points="linePoints"
      fill="none"
      stroke="#555"
      stroke-width="2"
    />

    <!-- 数据点 -->
    <circle
      v-for="(p, idx) in points"
      :key="idx"
      :cx="p.x"
      :cy="p.y"
      r="4"
      fill="#888"
    />

    <!-- X轴标签 -->
    <text
      v-for="(label, idx) in labels"
      :key="idx"
      :x="points[idx]!.x"
      :y="height - 5"
      font-size="10"
      text-anchor="middle"
      fill="#666"
    >
      {{ label }}
    </text>
  </svg>
</template>

<script lang="ts" setup>
import { computed, defineProps } from "vue";

interface ChartDataItem {
  date: string;
  score: number;
}

const props = defineProps<{
  data: ChartDataItem[];
  width?: number;
  height?: number;
}>();

const width = props.width ?? 400;
const height = props.height ?? 160;
const padding = 20;

// X轴标签
const labels = computed(() => props.data.map((i) => i.date));

// Y轴范围
const scores = computed(() => props.data.map((i) => i.score));
const yMin = computed(() => Math.min(...scores.value, 0));
const yMax = computed(() => Math.max(...scores.value, 100));

// 生成点坐标
const points = computed(() =>
  props.data.map((d, i) => {
    const x = (i / (props.data.length - 1)) * (width - 2 * padding) + padding;
    const y =
      height - padding - ((d.score - yMin.value) / (yMax.value - yMin.value)) * (height - 2 * padding);
    return { x, y };
  })
);

// 生成折线字符串
const linePoints = computed(() =>
  points.value.map((p) => `${p.x},${p.y}`).join(" ")
);

// 网格Y轴线
const yTicks = computed(() => {
  const steps = 5;
  const arr: number[] = [];
  for (let i = 0; i <= steps; i++) {
    arr.push(padding + ((height - 2 * padding) * i) / steps);
  }
  return arr.reverse();
});
</script>

<style scoped>
svg {
  display: block;
}
</style>
