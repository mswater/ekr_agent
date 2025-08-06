<!--
 * @Description: 竖向柱状图 + 折线图（可选）
 * @Author: Ma MengRu
 * @Date: 2024-03-25 11:29:33
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:56
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="isHasData"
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
import { BarChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { colorList, configColorsList, extension } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)

use([GridComponent, BarChart, CanvasRenderer])
const emit = defineEmits(['click'])

const chartRef = ref()

defineExpose({ chartRef })
const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      xData: [],
      barData: [],
      lineData: [],
      legendData: [],
      stack: '',
      xName: '',
      yName: '',
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

let isHasData = computed(() => {
  const len = props.data.barData
    ?.map((item: any) => {
      if (item.data) return item.data.length
    })
    ?.filter((item: any) => item !== 0)?.length

  return len
})

const getSeries = (data: any, type: string) => {
  let seriesData = []
  seriesData = data.map((item: { name: string; data: number[] }) => {
    return {
      type,
      name: item.name,
      barMaxWidth: 40,
      stack: props.data.stack || '',
      label: {
        show: props.data.stack ? false : chartConfig.value.isShowData,
        fontSize: chartConfig.value.dataSize,
        color: '#333',
        position: 'top',
        formatter: (params: any) => {
          if (type === 'line') {
            return params.value + '%'
          } else {
            return params.value > 0 ? params.value : ''
          }
        },
      },
      data: item.data,
    }
  })

  return seriesData
}

const option = computed(() => {
  const barSeries = getSeries(props.data.barData, 'bar')
  let lineSeries = []
  if (props.data.lineData) lineSeries = getSeries(props.data.lineData, 'line')
  const series = [...barSeries, ...lineSeries]
  const legendData = series.map((item: any) => item.name)

  let opt = {
    backgroundColor: '#fff',
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    legend: {
      show: legendData?.length > 1 ? true : false,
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
        return name.length > 7 ? name.substr(0, 7) + '...' : name
      },
      data: legendData,
    },
    grid: {
      left: '2%',
      bottom: '2%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        crossStyle: {
          color: '#999',
        },
      },
      confine: true,
      formatter: (params: any) => {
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
        params.map((item: any) => {
          if (item.value > 0) {
            str += `<p style="display:flex;justify-content: space-between;"><span>${item.marker}${item.seriesName}：</span><span>${item.value}</span></p>`
          }
        })
        return str
      },
    },

    xAxis: {
      type: 'category',
      name: props.data.xName || '',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (value: any) {
          if (value.length > 8) {
            return `${value.slice(0, 8)}...`
          }
          return value
        },
      },
      triggerEvent: true,
      data: props.data.xData,
    },
    yAxis: {
      type: 'value',
      name: props.data.yName || '专利数量',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        formatter: '{value}',
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
      },
    },
    series,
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
