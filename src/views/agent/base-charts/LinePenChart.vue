<!--
 * @Description:带拐点折线图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 09:08:14
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:48:59
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.data.length"
      ref="chartRef"
      class="chart"
      @click="onClick"
      :option="option"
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
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { configColorsList } from './constant'
use([TooltipComponent, GridComponent, LineChart, CanvasRenderer, UniversalTransition])
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)

const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      data: [],
      years: [],
    }),
  },
  years: {
    type: Array as any,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['click'])

const chartRef = ref()

defineExpose({ chartRef })

const option = computed(() => {
  const xData: any = []
  const yData: any = []
  props.data.data.map((item: any) => {
    xData.push([item[0]])
    yData.push([item[1]])
  })
  let xMax = 0
  let yMax = 0
  xMax = xData.sort((a: any, b: any) => a - b)[xData.length - 1]
  yMax = yData.sort((a: any, b: any) => a - b)[yData.length - 1]

  let opt = {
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
      formatter: function (params: any) {
        let str = ''
        for (const item of params) {
          str +=
            '<p style="margin-bottom:5px;"><span style="font-size:12px;font-weight:bold;color:#333333;">' +
            props.data.years[item.dataIndex] +
            '</span></p>' +
            '<p style="display:flex;align-items:center;line-height:24px;>"+"<span style="font-size:12px;color:#333333;">申请人：' +
            item.data[1] +
            '</span></p>' +
            '<p style="display:flex;align-items:center;line-height:24px;>"+"<span style="font-size:12px;color:#333333;">申请数：' +
            item.data[0] +
            '</span></p>'
        }
        return str
      },
    },
    grid: {
      left: '2%',
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      min: 0,
      max: xMax || 2500,
      show: true,
      type: 'value',
      name: '专利申请量（件）',
      nameTextStyle: {
        color: '#76838F',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLine: { onZero: false },
    },
    yAxis: {
      min: 0,
      max: yMax || 1400,
      show: true,
      type: 'value',
      axisLine: { show: true, onZero: false },
      name: '申请人数量（个）',
      nameTextStyle: {
        align: 'center',
        color: '#76838F',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        formatter: '{value}',
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
      },
    },
    series: [
      {
        id: 'a',
        type: 'line',
        smooth: true,
        symbolSize: 10,
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          formatter: function (params: any) {
            return props.data.years[params.dataIndex]
          },
          color: '#333',
        },
        data: props.data.data,
      },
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
  height: 500px;
}
</style>
