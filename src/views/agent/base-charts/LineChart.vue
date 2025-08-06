<!--
 * @Description: 折线图
 * @Author: Chen Fengtao
 * @Date: 2023-03-17 09:11:35
 * @LastEditors: liqingying
 * @LastEditTime: 2025-05-13 11:28:24
-->
<template>
  <v-chart class="chart" ref="chartRef" :option="option" @click="onClick" autoresize />
</template>

<script lang="ts" setup>
import { LineChart, ScatterChart } from 'echarts/charts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

import {
  DatasetComponent,
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { useChart } from '../hooks/useChart'

use([
  CanvasRenderer,
  LineChart,
  ScatterChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  DataZoomComponent,
  GridComponent,
  GraphicComponent,
  DatasetComponent,
])

const emit = defineEmits(['click'])

const props = defineProps({
  data: {
    required: true,
    type: Array as PropType<any[]>,
    default: () => [],
  },
  seriesName: {
    required: true,
    type: String,
    default: '',
  },
  dataZoomBottom: {
    type: String,
    default: '23%',
  },
})

const { graphic, updateGraphic, formatLabel, colorList } = useChart()
const labelLength = window.innerWidth <= 1420 ? 4 : 6

const chartRef = ref()

const option = ref<any>({
  backgroundColor: '#fff',
  // legend: {
  //   show:true
  // },
  tooltip: {
    show: false,
    trigger: 'axis',
    confine: true,
    // formatter: function (params: any) {
    //   if (params[1]) {
    //     return `${params[1].value[0]}年<br/>  ${params[1].value[2]}  ${params[1].value[1]}`
    //   } else {
    //     return `${params[0].name}年<br/>  ${params[0].data}`
    //   }
    // },
  },
  grid: {
    left: '5%',
    right: '8%',
    top: '10%',
    bottom: '15%',
  },
  xAxis: {
    type: 'category',
    show: false,
    // data: [],
    axisLine: {
      show: true,
      lineStyle: {
        color: '#7A7A7A',
      },
    },
    axisLabel: {
      show: true,
      color: '#76838F',
      lineHeight: 16,
      formatter: function (params: any) {
        return formatLabel(params, labelLength)
      },
    },
  },
  yAxis: {
    type: 'value',
    show: false,
    // minInterval: 1,
    axisLine: {
      show: true,
      lineStyle: {
        color: '#7A7A7A',
      },
    },
    axisLabel: {
      show: true,
      color: '#76838F',
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: '#DFDFE2',
        type: 'dashed',
      },
    },
  },
  series: [
    { type: 'line', symbolSize: 0 },
    {
      type: 'scatter',
      label: {
        show: true,
        formatter: '{@[2]}',
        position: 'top',
      },
    },
  ],
  graphic,
})

watch(
  () => props.data,
  () => {
    if (!props.data.length) {
      option.value.graphic = updateGraphic(false)
      return
    }
    option.value.graphic = updateGraphic(!!props.data.length)
    option.value.series = []
    props.data.forEach((item, index) => {
      if (index === 0) {
        option.value.xAxis.data = item.map((sItem: any) => sItem.year)
        option.value.xAxis.show = option.value.xAxis.data.length // 无数据隐藏坐标轴
        option.value.yAxis.show = item.length // 无数据隐藏坐标轴
      }
      option.value.series.push({
        type: 'line',
        symbolSize: 0,
        endLabel: {
          show: true,
          formatter: () => {
            return item[0]?.lineName
          },
        },
        color: colorList[index * 3],
        data: item.map((sItem: any) => sItem.data),
        emphasis: { focus: 'series' },
      })
      // 只有高纳德曲线显示散点
      if (item[0]?.lineName === '高纳德曲线') {
        let scatterData = [] as Array<any>
        scatterData = item
          .filter((sItem: any) => sItem.word !== '')
          .map((sItem: any) => {
            return [sItem.year, sItem.data, sItem.word]
          })
        for (var i = scatterData.length - 1; i > 0; i--) {
          if (i < scatterData.length - 1) {
            scatterData[i][2] === scatterData[i - 1][2] && (scatterData[i][2] = '')
          }
        }
        option.value.series.push({
          type: 'scatter',
          color: colorList[index * 3],
          symbolSize: 5,
          label: {
            show: true,
            formatter: '{@[2]}',
            position: 'top',
          },
          data: scatterData,
          emphasis: { focus: 'series' },
        })
      }
    })
  },
  {
    deep: true,
    immediate: true,
  }
)

const onClick = (params: any) => {
  emit('click', params)
}

defineExpose({
  chartRef,
})
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
