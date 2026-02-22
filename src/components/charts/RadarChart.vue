<template>
  <div class="radar-chart">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

// 定义数据接口
interface RadarIndicator {
  text: string;
  max: number;
}

interface RadarData {
  value: number[];
  name: string;
}

// 定义组件属性
const props = defineProps<{
  title?: string;
  subtext?: string;
  indicators?: RadarIndicator[];
  radarData?: RadarData[];
}>();

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);

    const indicators = props.indicators?.length
      ? props.indicators
      : [
          { text: 'IE8-', max: 400 },
          { text: 'IE9+', max: 400 },
          { text: 'Safari', max: 400 },
          { text: 'Firefox', max: 400 },
          { text: 'Chrome', max: 400 }
        ];

    const titleText = props.title?.trim() ?? '';
    const subtext = props.subtext?.trim() ?? '';
    const showTitle = Boolean(titleText || subtext);

    const normalizeValue = (value: number[]) => {
      if (value.length === indicators.length) return value;
      if (value.length > indicators.length) return value.slice(0, indicators.length);
      return [...value, ...Array(indicators.length - value.length).fill(0)];
    };

    const seriesData = props.radarData?.length
      ? props.radarData.map((item) => ({
          type: 'radar',
          name: item.name,
          symbol: 'circle',
          symbolSize: 4,
          lineStyle: {
            width: 2
          },
          areaStyle: {
            opacity: 0.2
          },
          data: [
            {
              value: normalizeValue(item.value),
              name: item.name
            }
          ]
        }))
      : null;

    const defaultSeries = () => {
      const series = [];
      for (let i = 1; i <= 28; i++) {
        series.push({
          type: 'radar',
          symbol: 'none',
          lineStyle: {
            width: 1
          },
          emphasis: {
            areaStyle: {
              color: 'rgba(0,250,0,0.3)'
            }
          },
          data: [
            {
              value: [
                (40 - i) * 10,
                (38 - i) * 4 + 60,
                i * 5 + 10,
                i * 9,
                (i * i) / 2
              ],
              name: i + 2000 + ''
            }
          ]
        });
      }
      return series;
    };

    const legendData = seriesData?.map((item) => item.name).filter(Boolean) ?? [];

    const option = {
      title: showTitle
        ? {
            text: titleText,
            subtext,
            top: 10,
            left: 10
          }
        : undefined,
      tooltip: {
        trigger: 'item'
      },
      legend: {
        show: legendData.length > 1,
        bottom: 10,
        data: legendData
      },
      radar: {
        indicator: indicators
      },
      series: seriesData ?? defaultSeries()
    };

    chartInstance.setOption(option);
  }
};

// 监听数据变化，重新渲染图表
watch(
  () => [props.title, props.subtext, props.indicators, props.radarData],
  () => {
    initChart();
  },
  { deep: true }
);

const handleResize = () => {
  chartInstance?.resize();
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  chartInstance?.dispose();
});
</script>

<style scoped>
.radar-chart {
  width: 100%;
  height: 100%;
  min-height: 400px;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 400px;
}
</style>
