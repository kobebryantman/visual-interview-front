<template>
  <div class="radar-chart">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, defineProps } from 'vue'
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
    
    // 使用默认数据或传入的数据
    const title = props.title || 'Proportion of Browsers';
    const subtext = props.subtext || 'Fake Data';
    const indicators = props.indicators || [
      { text: 'IE8-', max: 400 },
      { text: 'IE9+', max: 400 },
      { text: 'Safari', max: 400 },
      { text: 'Firefox', max: 400 },
      { text: 'Chrome', max: 400 }
    ];
    
    // 生成默认雷达数据
    const generateDefaultRadarData = () => {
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
    
    // 生成默认图例数据
    const generateDefaultLegendData = () => {
      const list = [];
      for (let i = 1; i <= 28; i++) {
        list.push(i + 2000 + '');
      }
      return list;
    };
    
    const option = {
      title: {
        text: title,
        subtext: subtext,
        top: 10,
        left: 10
      },
      tooltip: {
        trigger: 'item'
      },
      legend: {
        type: 'scroll',
        bottom: 10,
        data: generateDefaultLegendData()
      },
      visualMap: {
        top: 'middle',
        right: 10,
        inRange: {
          color: ['red', 'yellow']
        },
        calculable: true
      },
      radar: {
        indicator: indicators
      },
      series: generateDefaultRadarData()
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