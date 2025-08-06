<!--
 * @Description: 水平柱状图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 09:08:14
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:48:54
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.yAxisData?.length"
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
import { colorList, configColorsList, extension } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
use([
  ToolboxComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  BarChart,
  CanvasRenderer,
  UniversalTransition,
])

const emit = defineEmits(['click'])

const chartRef = ref()

defineExpose({ chartRef })

const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      name: '',
      xName: '申请年',
      yAxisData: [],
      data: [],
      legendData: [],
      otherData: [],
      isCompare: false,
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const getSeries = (data: any) => {
  let seriesData = []
  seriesData = data.map((item: { name: string; data: number[] }) => {
    return {
      type: 'bar',
      name: item.name,
      barMaxWidth: 40,
      stack: props.data.stack || '',
      label: {
        show: chartConfig.value.isShowData,
        fontSize: chartConfig.value.dataSize,
        color: '#333',
        position: 'right',
        formatter: (params: any) => (params.value > 0 ? params.value : ''),
      },
      data: item.data,
    }
  })

  return seriesData
}

const option = computed(() => {
  const barSeries = getSeries(props.data.data)
  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      confine: true,
      formatter: function (params: any) {
        let patentName = ''
        if (props.data.otherData) {
          patentName = props.data.otherData.filter(
            (item: any) => item.openNo === params[0].axisValueLabel
          )[0]?.patentName
        }
        let str =
          '<p style="margin-bottom:5px;"><span style="font-size:12px;font-weight:bold;color:#333333;">' +
          params[0].axisValueLabel +
          '</span></p>'
        if (patentName) {
          str +=
            '<p style="margin-bottom:5px;"><span style="font-size:12px;color:#333333;">' +
            patentName +
            '</span></p>'
        }
        if (props.data.isCompare) {
          for (const item of params) {
            if (item.value > 0) {
              str +=
                '<p style="display:flex;justify-content: space-between;line-height:24px;">' +
                '<span >' +
                item.marker +
                item.name +
                '：</span>' +
                '<span>' +
                item.value +
                '</span></p>'
            }
          }
        } else {
          for (const item of params) {
            if (item.value > 0) {
              str +=
                '<p style="display:flex;justify-content: space-between;line-height:24px;">' +
                '<span >' +
                item.marker +
                item.seriesName +
                '：</span>' +
                '<span>' +
                item.value +
                '</span></p>'
            }
          }
        }

        return str
      },
    },
    grid: {
      left: '2%',
      top: props.data.legendData?.length ? '5%' : '1%',
      right: '4%',
      bottom: props.data.xName ? '9%' : '1%',
      containLabel: true,
    },
    calculable: true,
    legend: {
      show: props.data.legendData?.length ? true : false,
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

    xAxis: {
      type: 'value',
      name: props.data.xName,
      nameLocation: 'middle',
      nameTextStyle: {
        color: '#333',
        padding: [30, 0],
      },
    },
    yAxis: {
      type: 'category',
      data: props.data.yAxisData,
      inverse: true,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      triggerEvent: true,
      axisLabel: {
        interval: props.data.yAxisData.length >= 41 ? 1 : 0,
        fontSize: '10px',
        color: '#76838F',
        formatter: function (value: any) {
          if (value.length > 15) {
            return `${value.slice(0, 15)}...`
          }
          return value
        },
      },
    },
    series: barSeries,
  }

  return opt
})

const onMousemove = (params: any) => {
  if (params.componentType == 'yAxis') extension(params, params.componentType, 'mouseover')
}

const onMouseout = (params: any) => {
  if (params.componentType == 'yAxis') extension(params, params.componentType, 'mouseout')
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
