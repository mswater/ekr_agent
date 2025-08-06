<!--
 * @Description: 气泡图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 09:56:31
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:35
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.data?.length"
      ref="chartRef"
      class="chart"
      :option="option"
      @click="onClick"
      @mousemove="onMousemove"
      @mouseout="onMouseout"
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
import { sizeLinear } from '@/utils'
import { ScatterChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { colorList, configColorsList, extension } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  ScatterChart,
  CanvasRenderer,
  UniversalTransition,
])
const emit = defineEmits(['click'])
const chartRef = ref()

defineExpose({ chartRef })

const props = defineProps({
  data: {
    required: true,
    type: Object as PropType<{
      data: any[]
      xData: any[]
      yData: any[]
      legendData?: any[]
      xName?: string
      yName?: string
      dataset?: false
      patentClaDesc?: any
    }>,
    default: () => ({
      data: [],
      xData: [],
      yData: [],
      legendData: [],
      xName: '',
      yName: '地域',
      patentClaDesc: {},
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})
const domain: any = ref([])
const getSeries = (data: any) => {
  let seriesData = []
  domain.value = []
  let arr: any = []
  data.map((item: any) => {
    arr.push([...item.data])
  })
  const newArr = arr?.flat(Infinity).sort((a: any, b: any) => a - b)
  domain.value = [newArr[0], newArr[newArr.length - 1]]
  seriesData = data.map((item: { name: string; data: number[] }) => {
    let seriesItem: any = {
      name: item.name,
      type: 'scatter',
      symbolSize: function (val: any) {
        if (val[2] > 0) return sizeLinear(val[2], domain.value, [15, 40])
      },
      label: {
        show: chartConfig.value.isShowData,
        fontSize: chartConfig.value.dataSize,
        formatter: function (params: any) {
          return params.data[2] > 0 ? params.data[2] : ''
        },
        color: '#333',
      },
      data: item.data,
      animationDelay: function (idx: any) {
        return idx * 5
      },
    }
    return seriesItem
  })
  return seriesData
}
const option = computed(() => {
  const seriesData = getSeries(props.data.data)

  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    legend: {
      show: props.data.legendData?.length ? true : false,
      type: 'scroll',
      orient: 'vertical',
      left: 'right',
      top: 20,
      tooltip: {
        show: true,
        position: 'top',
        trigger: 'item',
      },
      textStyle: {
        fontSize: chartConfig.value.legendSize,
      },
      formatter: function (name: any) {
        return name.length > 8 ? name.substr(0, 8) + '...' : name
      },
      data: props.data.legendData,
    },
    grid: {
      left: 0,
      top: '10%',
      bottom: 0,
      right: props.data.legendData?.length ? '15%' : '10%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      position: 'right',
      confine: true,
      axisPointer: {
        type: 'shadow',
      },
      show: true,
      formatter: function (params: any) {
        const { name } = params[0]
        let str =
          '<p style="margin-bottom:5px;"><span style="font-size:12px;font-weight:bold;color:#333333;">' +
          name +
          '</span></p>'
        if (props.data.patentClaDesc) {
          str += `<p style="margin-bottom:5px;width:220px;font-size:12px;line-height:14px;white-space:wrap;word-break:break-all;">${
            props.data.patentClaDesc[name] ?? ''
          }</p>`
        }

        for (const item of params.reverse()) {
          if (item.value[2] > 0) {
            str +=
              '<p style="display:flex;justify-content: space-between;line-height:24px;">' +
              '<span >' +
              item.marker +
              props.data.yData[item.value[1]] +
              '：</span>' +
              '<span>' +
              item.value[2] +
              '</span></p>'
          }
        }
        return str
      },
    },

    xAxis: {
      name: props.data.xName || '分类号',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        show: true,
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (value: any) {
          if (value.length > 10) {
            return `${value.slice(0, 10)}...`
          }
          return value
        },
      },
      nameGap: 30,
      show: true,
      type: 'category',
      data: props.data.xData,
      boundaryGap: ['20%', '20%'],
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      triggerEvent: true,
      axisTick: {
        show: false, // 是否显示坐标轴刻度
      },
    },
    yAxis: {
      name: props.data.yName || '申请人',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      nameGap: 30,
      type: 'category',
      show: true,
      data: props.data.yData,
      triggerEvent: true,
      axisLabel: {
        interval: seriesData.length > 40 ? 1 : 0,
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (value: any) {
          if (value.length > 15) {
            return `${value.slice(0, 15)}...`
          }
          return value
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      axisLine: {
        show: false,
      },
    },
    series: seriesData,
  }
  return opt
})

const onMousemove = (params: any) => {
  if (params.targetType === 'axisName') return
  if (params.componentType == 'xAxis')
    extension(params, params.componentType, 'mouseover', props.data.patentClaDesc)
}

const onMouseout = (params: any) => {
  if (params.targetType === 'axisName') return
  if (params.componentType == 'xAxis')
    extension(params, params.componentType, 'mouseout', props.data.patentClaDesc)
}

const route = useRoute()
const onClick = debounce((params: any) => {
  if (route.path.includes('/panorama')) emit('click', params)
}, 500)
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
