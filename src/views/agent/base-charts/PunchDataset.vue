<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="isHasData > 0"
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
import { sizeLinear } from '@/utils'
import { LineChart, ScatterChart } from 'echarts/charts'
import {
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  TransformComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { LabelLayout, UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { colorList, configColorsList } from './constant'

use([
  DatasetComponent,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  TransformComponent,
  ScatterChart,
  LineChart,
  CanvasRenderer,
  UniversalTransition,
  LabelLayout,
])
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)

const props = defineProps({
  data: {
    type: Object as PropType<{
      data: any[]
      legendData: any[]
      xName?: string
      yName?: string
    }>,
    default: () => ({
      data: [],
      legendData: [] as any,
      xName: '',
      yName: '地域',
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])
const chartRef = ref()

defineExpose({ chartRef })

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
        if (val[0] > 0) return sizeLinear(val[0], domain.value, [15, 40])
        if (val[0] <= 0 && val[1] > 0) return sizeLinear(val[1], domain.value, [15, 40])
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

let isHasData = computed(() => {
  const len = props.data.data
    ?.map((item: any) => {
      if (item.data) return item.data.length
    })
    ?.filter((item: any) => item !== 0)?.length

  return len
})

const option = computed(() => {
  const seriesData = getSeries(props.data.data)

  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    legend: {
      show: props.data.legendData?.length > 1 ? true : false,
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
      left: '2%',
      right: '15%',
      bottom: 0,
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
      confine: true,
      position: 'right',
      show: true,
      formatter: function (params: any) {
        let str = ''
        for (const item of params) {
          str +=
            '<p style="display:flex;justify-content: space-between;line-height:24px;">' +
            '<p style="font-weight:bold;color:#333">' +
            props.data?.legendData[item.seriesIndex] +
            '</p>' +
            '<p >' +
            props.data.xName +
            ':' +
            item.data[0] +
            '</p>' +
            '<p>' +
            props.data.yName +
            ':' +
            item.data[1] +
            '</p></p>'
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
      boundaryGap: [0, '40%'],
      axisLabel: {
        show: true,
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
        },
      },
    },
    yAxis: {
      name: props.data.yName || '申请人',
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      show: true,
      axisLabel: {
        margin: 20,
        fontSize: chartConfig.value.axisDataSize,
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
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
onMounted(() => {})
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
