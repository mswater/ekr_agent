<!--
 * @Description: 双y轴柱状+折线图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 09:56:31
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:52:45
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.barData.length"
      ref="chartRef"
      class="chart"
      :option="option"
      @click="onClick"
      autoresize
    />
    <EkrEmptyList
      url="/images/report-empty.png"
      w="207px"
      h="150px"
      description=""
      v-else
      :loading="loading"
    ></EkrEmptyList>
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama/index'
import { BarChart, LineChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  ToolboxComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { configColorsList } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)

use([
  ToolboxComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  BarChart,
  LineChart,
  CanvasRenderer,
  UniversalTransition,
])
const emit = defineEmits(['click', 'finished'])

const chartRef = ref()

defineExpose({ chartRef })

const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      xData: [],
      xName: '申请年',
      barData: [],
      legendData: [],
      lineData: [],
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const option = computed(() => {
  let opt = {
    backgroundColor: '#fff',
    color: configColorsList[chartConfig.value.colorIndex].colors,
    tooltip: {
      trigger: 'axis',
      confine: true,
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: '#999',
        },
      },
    },
    grid: {
      left: '3.5%',
      right: '2%',
      top: '10%',
      bottom: props.data.legendData.length ? '10%' : '5%',
      containLabel: true,
    },
    legend: {
      data: ['申请', '其他国家申请', '授权', '其他国家授权', '授权占比', '其他国家授权占比'],
      bottom: 0,
      textStyle: {
        // width: 80,
        // overflow: 'truncate',
        fontSize: chartConfig.value.legendSize,
      },
    },
    xAxis: [
      {
        type: 'category',
        name: props.data.xName,
        nameLocation: 'middle',
        nameTextStyle: {
          color: '#333',
          padding: [30, 0],
          fontSize: chartConfig.value.axisTitSize,
        },
        data: props.data.xData,
        axisPointer: {
          type: 'shadow',
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          rotate: -45,
          color: '#333333',
          fontSize: chartConfig.value.axisDataSize,
        },
      },
    ],
    yAxis: [
      {
        type: 'value',
        name: '专利数量',
        nameLocation: 'end',
        nameTextStyle: {
          color: '#999',
          fontSize: chartConfig.value.axisTitSize,
        },
        axisLabel: {
          formatter: '{value}',
          color: '#333333',
          fontSize: chartConfig.value.axisDataSize,
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
          },
        },
      },
      {
        type: 'value',
        name: props.data.legendData[2] || '授权占比',
        nameLocation: 'end',
        nameTextStyle: {
          color: '#999',
          fontSize: chartConfig.value.axisTitSize,
        },
        // min: 0,
        // max: 100,
        axisLabel: {
          formatter: '{value}%',
          color: '#333333',
          fontSize: chartConfig.value.axisDataSize,
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
          },
        },
      },
    ],
    series: [
      {
        name: props.data.legendData[0] || '申请',
        type: 'bar',
        stack: 'apply',
        barMaxWidth: '40%',
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          color: '#333',
          position: 'top',
        },
        data: props.data.barData[0],
      },
      props.data.barData2
        ? {
            name: '其他国家' + props.data.legendData[0] || '申请',
            type: 'bar',
            stack: 'apply',
            barMaxWidth: '40%',
            label: {
              show: chartConfig.value.isShowData,
              fontSize: chartConfig.value.dataSize,
              color: '#333',
              position: 'top',
            },
            data: props.data.barData2[0],
            itemStyle: {
              color: '#9c6cf3',
            },
          }
        : null,
      props.data.barData[1]?.length
        ? {
            name: props.data.legendData[1] || '授权',
            type: 'bar',
            stack: 'authorize',
            barMaxWidth: '40%',
            label: {
              show: chartConfig.value.isShowData,
              fontSize: chartConfig.value.dataSize,
              color: '#333',
              position: 'top',
              formatter: (params: any) => {
                return params.value > 0 ? params.value : ''
              },
            },
            data: props.data.barData[1],
          }
        : null,
      props.data.barData2 && props.data.barData2[1]?.length
        ? {
            name: '其他国家' + props.data.legendData[1] || '授权',
            type: 'bar',
            stack: 'authorize',
            barMaxWidth: '40%',
            label: {
              show: chartConfig.value.isShowData,
              fontSize: chartConfig.value.dataSize,
              color: '#333',
              position: 'top',
              formatter: (params: any) => {
                return params.value > 0 ? params.value : ''
              },
            },
            data: props.data.barData2[1],
            itemStyle: {
              color: '#00e3b9',
            },
          }
        : null,
      {
        name: props.data.legendData[2] || '授权占比',
        type: 'line',
        yAxisIndex: 1,
        tooltip: {
          valueFormatter: function (value: any) {
            return value + '%'
          },
        },
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          color: '#333',
          position: 'top',
          formatter: (params: any) => {
            return params.value > 0 ? params.value + '%' : ''
          },
        },
        data: props.data.lineData,
      },
      props.data.lineData2
        ? {
            name: '其他国家' + props.data.legendData[2] || '授权占比',
            type: 'line',
            yAxisIndex: 1,
            tooltip: {
              valueFormatter: function (value: any) {
                return value + '%'
              },
            },
            label: {
              show: chartConfig.value.isShowData,
              fontSize: chartConfig.value.dataSize,
              color: '#333',
              position: 'top',
              formatter: (params: any) => {
                return params.value > 0 ? params.value + '%' : ''
              },
            },
            data: props.data.lineData2,
            itemStyle: {
              color: '#fac858',
            },
          }
        : null,
    ],
  }

  return opt
})

const route = useRoute()
const onClick = debounce((params: any) => {
  if (route.path.includes('/panorama')) emit('click', params)
}, 500)
onMounted(() => {})
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
