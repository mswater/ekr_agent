<!--
 * @Description: 多折线图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 11:29:33
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:04
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.data?.length"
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
import { LineChart } from 'echarts/charts'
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
import { colorList, configColorsList } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  LineChart,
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
      isArea: false,
      data: [],
      xData: [],
      yName: '专利数量',
      patentClaDesc: {},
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
    let seriesItem: any = {
      type: 'line',
      name: item.name,
      smooth: true,
      label: {
        show: chartConfig.value.isShowData,
        fontSize: chartConfig.value.dataSize,
        color: '#333',
        position: 'top',
        formatter: (params: any) => {
          if (props.data.yName === '专利集中度') {
            return params.value > 0 ? params.value + '%' : ''
          } else {
            return params.value > 0 ? params.value : ''
          }
        },
      },

      data: item.data,
    }
    if (props.data.isArea) {
      seriesItem.areaStyle = {}
    }
    return seriesItem
  })

  return seriesData
}

const option = computed(() => {
  const data = props.data.data
  const seriesData = getSeries(data)

  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    tooltip: {
      confine: true,
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: (params: any) => {
        let count = 0
        params.forEach((item: any) => {
          count += item.value
        })
        if (count === 0) return ''
        let str =
          '<p style="margin-bottom:5px;"><span style="font-size:12px;font-weight:bold;color:#333333;">' +
          params[0].name +
          '</span></p>'

        params.map((item: any) => {
          if (item.value > 0) {
            str += `<p style="display:flex;justify-content: space-between;"><span>${item.marker}${
              item.seriesName
            }：</span><span>${
              props.data.yName === '专利集中度' ? item.value + '%' : item.value
            }</span></p>`
          }
        })
        return str
      },
    },
    grid: {
      left: '2%',
      bottom: 0,
      right: data.length > 1 ? '12%' : '5%',
      containLabel: true,
    },
    legend: {
      show: data.length > 1 ? true : false,
      type: 'scroll',
      orient: 'vertical',
      left: 'right',
      top: 20,
      tooltip: {
        show: true,
        position: 'left',
        trigger: 'item',
        formatter: function (params: any) {
          const { name } = params
          let str = `<p style="width:150px;white-space:wrap;word-break:break-all;">${name}</p>`
          if (props.data.patentClaDesc) {
            str += `<p style="width:150px;white-space:wrap;word-break:break-all;">${
              props.data.patentClaDesc[name] ?? ''
            }</p>`
          }
          return str
        },
      },
      textStyle: {
        fontSize: chartConfig.value.legendSize,
      },
      formatter: function (name: any) {
        return name.length > 8 ? name.substr(0, 8) + '...' : name
      },
      data: seriesData.map((item: any) => item.name) || [],
    },

    xAxis: {
      type: 'category',
      boundaryGap: false,
      name: '申请年',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        show: true,
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
      },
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
        show: true,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
        formatter: (val: any) => {
          if (props.data.yName === '专利集中度') {
            return val + '%'
          } else {
            return val
          }
        },
      },
    },
    series: seriesData,
  }

  return opt
})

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
