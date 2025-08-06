<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.data.length"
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
      style="margin-top: 200px"
    ></EkrEmptyList>
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama'
import { HeatmapChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, VisualMapComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { configColorsList, formatLabel } from './constant'
use([TooltipComponent, GridComponent, VisualMapComponent, HeatmapChart, CanvasRenderer])
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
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
      xName?: string
      yName?: string
    }>,
    default: () => ({
      data: [],
      xData: [],
      yData: [],
      xName: '',
      yName: '地域',
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const option = computed(() => {
  const newArr = props.data.data?.flat(Infinity).sort((a: any, b: any) => a - b)

  let opt = {
    tooltip: {
      position: 'top',
    },
    legend: {
      show: false,
      textStyle: {
        width: 80,
        overflow: 'truncate',
        fontSize: chartConfig.value.legendSize,
      },
    },
    grid: {
      left: 0,
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      name: props.data.xName,
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        show: true,
        interval: 0,
        rotate: -45,
        color: '#333333',
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (params: any) {
          return formatLabel(params, 10)
        },
      },
      data: props.data.xData,
      splitArea: {
        show: true,
      },
    },
    yAxis: {
      type: 'category',
      name: props.data.yName,
      nameTextStyle: {
        color: '#333',
        fontSize: chartConfig.value.axisTitSize,
      },
      axisLabel: {
        margin: 20,
        fontSize: chartConfig.value.axisDataSize,
        formatter: function (params: any) {
          return formatLabel(params, 10)
        },
      },
      data: props.data.yData,
      splitArea: {
        show: true,
      },
    },
    visualMap: {
      show: false,
      min: 0,
      max: newArr[newArr.length - 1],
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '15%',
      color: configColorsList[chartConfig.value.colorIndex].colors,
    },
    series: [
      {
        name: '',
        type: 'heatmap',
        data: props.data.data,
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          formatter: function (params: any) {
            return params.data[2] > 0 ? params.data[2] : ''
          },
          color: '#333',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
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
  height: 550px;
}
</style>
