<template>
  <div class="gradient-line-chart">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, defineProps } from 'vue'
import * as echarts from 'echarts'

// 定义数据接口
interface ChartData {
  date: string;
  value: number;
}

// 定义组件属性
const props = defineProps<{
  chartData: ChartData[];
  titleTop?: string;
  titleBottom?: string;
}>();

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 计算日期列表和值列表
const dateList = props.chartData.map(item => item.date);
const valueList = props.chartData.map(item => item.value);

const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    
    // 计算日期列表和值列表
    const dateList = props.chartData.map(item => item.date);
    const valueList = props.chartData.map(item => item.value);
    
    // 计算最大值
    const maxValue = Math.max(...valueList, 400);
    
    const option = {
      visualMap: [
        {
          show: false,
          type: 'continuous',
          seriesIndex: 0,
          min: 0,
          max: maxValue
        },
        {
          show: false,
          type: 'continuous',
          seriesIndex: 1,
          dimension: 0,
          min: 0,
          max: dateList.length - 1
        }
      ],
      title: [
        {
          left: 'center',
          text: props.titleTop || 'Gradient along the y axis'
        },
        {
          top: '55%',
          left: 'center',
          text: props.titleBottom || 'Gradient along the x axis'
        }
      ],
      tooltip: {
        trigger: 'axis'
      },
      xAxis: [
        {
          data: dateList
        },
        {
          data: dateList,
          gridIndex: 1
        }
      ],
      yAxis: [
        {},
        {
          gridIndex: 1
        }
      ],
      grid: [
        {
          bottom: '60%'
        },
        {
          top: '60%'
        }
      ],
      series: [
        {
          type: 'line',
          showSymbol: false,
          data: valueList
        },
        {
          type: 'line',
          showSymbol: false,
          data: valueList,
          xAxisIndex: 1,
          yAxisIndex: 1
        }
      ]
    };
    
    chartInstance.setOption(option);
  }
};

// 监听数据变化，重新渲染图表
watch(
  () => props.chartData,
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
.gradient-line-chart {
  width: 100%;
  height: 100%;
  min-height: 500px;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 500px;
}
</style>