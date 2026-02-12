<template>
  <div class="combined-chart">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, defineProps } from 'vue'
import * as echarts from 'echarts'

// 定义数据接口
interface ChartSource {
  product: string;
  [year: string]: number | string;
}

// 定义组件属性
const props = defineProps<{
  chartData?: {
    source: ChartSource[] | (string | number)[][];
  };
  title?: string;
}>();

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    
    // 检查数据类型并进行相应处理
    let source;
    if (props.chartData?.source && props.chartData.source.length > 0) {
      const firstItem = props.chartData.source[0];
      // 如果第一个项目是数组，则认为整个源是二维数组格式
      if (Array.isArray(firstItem)) {
        source = props.chartData.source as (string | number)[][];
      } else {
        // 否则认为是对象数组格式，将其转换为二维数组
        const objArray = props.chartData.source as ChartSource[];
        if (objArray.length > 0 && objArray[0]) {
          const keys = Object.keys(objArray[0]);
          const header = keys;
          const rows = objArray.map(item => keys.map(key => item[key]));
          source = [header, ...rows];
        } else {
          // 如果对象数组为空或第一个元素不存在，使用默认数据
          source = [
            ['product', '2012', '2013', '2014', '2015', '2016', '2017'],
            ['Milk Tea', 56.5, 82.1, 88.7, 70.1, 53.4, 85.1],
            ['Matcha Latte', 51.1, 51.4, 55.1, 53.3, 73.8, 68.7],
            ['Cheese Cocoa', 40.1, 62.2, 69.5, 36.4, 45.2, 32.5],
            ['Walnut Brownie', 25.2, 37.1, 41.2, 18, 33.9, 49.1]
          ];
        }
      }
    } else {
      // 使用默认数据
      source = [
        ['product', '2012', '2013', '2014', '2015', '2016', '2017'],
        ['Milk Tea', 56.5, 82.1, 88.7, 70.1, 53.4, 85.1],
        ['Matcha Latte', 51.1, 51.4, 55.1, 53.3, 73.8, 68.7],
        ['Cheese Cocoa', 40.1, 62.2, 69.5, 36.4, 45.2, 32.5],
        ['Walnut Brownie', 25.2, 37.1, 41.2, 18, 33.9, 49.1]
      ];
    }
    
    const option = {
      legend: {},
      tooltip: {
        trigger: 'axis',
        showContent: false
      },
      dataset: {
        source: source
      },
      xAxis: { type: 'category' },
      yAxis: { gridIndex: 0 },
      grid: { top: '55%' },
      series: [
        {
          type: 'line',
          smooth: true,
          seriesLayoutBy: 'row',
          emphasis: { focus: 'series' }
        },
        {
          type: 'line',
          smooth: true,
          seriesLayoutBy: 'row',
          emphasis: { focus: 'series' }
        },
        {
          type: 'line',
          smooth: true,
          seriesLayoutBy: 'row',
          emphasis: { focus: 'series' }
        },
        {
          type: 'line',
          smooth: true,
          seriesLayoutBy: 'row',
          emphasis: { focus: 'series' }
        },
        {
          type: 'pie',
          id: 'pie',
          radius: '30%',
          center: ['50%', '25%'],
          emphasis: {
            focus: 'self'
          },
          label: {
            formatter: '{b}: {@2012} ({d}%)'
          },
          encode: {
            itemName: 'product',
            value: '2012',
            tooltip: '2012'
          }
        }
      ]
    };
    
    chartInstance.setOption(option);
    
    // 添加交互事件
    chartInstance.on('updateAxisPointer', function (params: any) {
      const xAxisInfo = params.axesInfo?.find((axisInfo: any) => axisInfo.axisDim === 'x');
      if (xAxisInfo) {
        const dimension = xAxisInfo.value + 1;
        chartInstance?.dispatchAction({
          type: 'highlight',
          dimension: dimension,
          dataIndex: params.dataIndex
        });
      }
    });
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
.combined-chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
.chart-container {
  width: 100%;
  height: 100%;
}
</style>

<style scoped>
.combined-chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
.chart-container {
  width: 100%;
  height: 100%;
}
</style>


<style scoped>
.combined-chart {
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