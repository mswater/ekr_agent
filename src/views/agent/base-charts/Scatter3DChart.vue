<!--
 * @Description: 三维气泡图
 * @Author: liqingying
 * @Date: 2024-06-03 16:57:47
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:52
-->
<template>
  <n-spin :show="isSetLoading">
    <div @click="onClick" class="scatter3D-chart chart-box" ref="scatter3DRef"></div>
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama/index'
import { uuid } from '@/utils'
import { scaleLinear } from 'd3'
import * as echarts from 'echarts'
import { cloneDeep, debounce } from 'lodash-es'

import { extension, formatLabel } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({} as any),
  },
  patentClaDesc: {
    type: Object as any,
    default: () => ({} as any),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])
const scatter3DRef = ref()
const chartRef = ref<any>(null)

const sizeLinear = (val: number, minVal: number, maxVal: number) => {
  const linear = scaleLinear().domain([minVal, maxVal]).range([5, 40])
  return linear(val)
}

let resData: any = reactive({})

const chartData: any = ref([])
let domain: any = ref([])
const drawEchart = () => {
  resData = cloneDeep(props.data) || {}
  chartData.value = resData.data.map((item: any) => {
    const xi = resData.xData?.findIndex((ite: any) => ite == item.value[0])
    const yi = resData.yData?.findIndex((ite: any) => ite == item.value[1])
    item.value = [xi, yi, item.value[2]]
    return item.value
  })

  const newArr = chartData.value?.flat(Infinity).sort((a: any, b: any) => a - b)
  domain.value = [newArr[0], newArr[newArr.length - 1]]
  const option = {
    legend: {
      data: resData.legend,
      show: props.data.legend?.length ? true : false,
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
    },
    tooltip: {
      position: 'top',
      confine: true,
    },
    grid: {
      left: '2%',
      bottom: 0,
      right: props.data.legend?.length ? '15%' : '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: resData.xData,
      boundaryGap: ['20%', '20%'],
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      axisLine: {
        show: true,
      },
      triggerEvent: true,
      name: props.data.xName || '申请年',
      axisLabel: {
        show: true,
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (params: any) {
          return formatLabel(params, 10)
        },
      },
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
    },
    yAxis: {
      type: 'category',
      data: resData.yData,
      axisLine: {
        show: true,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      name: props.data.yName || '受理局',
      axisLabel: {
        margin: 20,
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (params: any) {
          return formatLabel(params, 15)
        },
      },
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
    },
    series: [
      {
        type: 'scatter',
        symbol: 'circle',
        symbolSize: 0,
        data: chartData.value,
      },
    ],
  }

  return option
}

const formattedData = () => {
  const chartModel = chartRef.value.getModel().getSeriesByIndex(0)
  const chartInfo = chartModel.getData()
  const layoutData = chartInfo._itemLayouts
  const pieSeries: any = []
  chartData.value.forEach((item: any, ind: number) => {
    const coord = layoutData[ind]
    item.push(coord)
    let seriesData: any = []
    resData.data[ind].pieData.map((ite: number, index: number) => {
      if (Number(ite) > 0) {
        seriesData.push({
          value: ite,
          name: resData.legend[index],
          tooltip: {
            trigger: 'item',
          },
        })
      }
    })
    pieSeries.push({
      focusNodeAdjacency: true,
      name: '',
      hoverAnimation: false,
      id: uuid(),
      zlevel: 10,
      type: 'pie',
      startAngle: 90, //起始角度
      clockwise: true, //生长方向，是否顺时针
      radius: seriesData.length === 0 ? 0 : sizeLinear(item[2], domain.value[0], domain.value[1]),
      center: coord,
      label: {
        show: false,
        position: 'center',
      },
      data: seriesData,
    })
  })

  return pieSeries
}

const onMousemove = (params: any) => {
  if (params.targetType === 'axisName') return
  if (params.componentType == 'xAxis')
    extension(params, params.componentType, 'mouseover', props.patentClaDesc)
}

const onMouseout = (params: any) => {
  if (params.targetType === 'axisName') return
  if (params.componentType == 'xAxis')
    extension(params, params.componentType, 'mouseout', props.patentClaDesc)
}

const reInitChart = () => {
  if (chartRef.value) chartRef.value.clear()
  chartRef.value = markRaw(echarts.init(scatter3DRef.value))
  const option: any = drawEchart()
  chartRef.value.setOption(option, true)

  const pieSeries = formattedData()
  chartRef.value.setOption({
    series: pieSeries,
  })
}

const initChart = () => {
  nextTick(() => {
    reInitChart()
    window.addEventListener(
      'resize',
      debounce(() => {
        chartRef.value.resize()
        reInitChart()
      }, 300)
    )

    // 鼠标移入事件
    chartRef.value.on('mouseover', function (event: any) {
      onMousemove(event)
    })
    // 鼠标移出事件
    chartRef.value.on('mouseout', function (event: any) {
      onMouseout(event)
    })
  })
}

const route = useRoute()
const onClick = debounce(() => {
  chartRef.value.on('click', (params: any) => {
    if (route.path.includes('/panorama')) emit('click', params)
  })
}, 500)

defineExpose({
  initChart,
  chartRef,
})

watchEffect(() => {
  if (props.data.data.length > 0) {
    initChart()
  }
})
</script>

<style lang="less" scoped>
.chart-box {
  height: 550px;
}
</style>
