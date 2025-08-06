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
    ></EkrEmptyList>
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama/index'
import { MapChart } from 'echarts/charts'
import { GeoComponent, TooltipComponent, VisualMapComponent } from 'echarts/components'
import { registerMap, use } from 'echarts/core'
import { UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import chinaJson from '../js/china.json'
import { configColorsList } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
use([
  TooltipComponent,
  GeoComponent,
  VisualMapComponent,
  CanvasRenderer,
  UniversalTransition,
  MapChart,
])
registerMap('china', chinaJson as any)
const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      data: [],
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

const option = computed(() => {
  let maxVal = 0
  props.data.data.map((item: any) => {
    if (item.value > maxVal) {
      maxVal = item.value
    }
  })
  const opts = {
    grid: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    },
    tooltip: {
      show: true,
      enterable: true,
      formatter: (params: any) => {
        return params.name + ':' + (params.value || 0)
      },
    },
    visualMap: {
      type: 'continuous',
      text: ['', ''],
      showLabel: true,
      left: '0',
      min: 0,
      max: maxVal,
      itemWidth: 15,
      itemHeight: 80,
      inRange: {
        color: ['#eee', configColorsList[chartConfig.value.colorIndex].colors[0]],
      },
      splitNumber: 6,
      textStyle: {
        width: 50,
        overflow: 'break',
      },
    },
    geo: {
      show: true,
      map: 'china',
      roam: false,
      zoom: 1.2,
      top: '8%',
      label: {
        show: true,
        color: '#ffffff',
      },
      itemStyle: {
        areaColor: '#ccc',
        borderColor: '#bbb',
        borderWidth: 1,
      },
      emphasis: {
        itemStyle: {
          areaColor: '#FFAE00',
        },
        label: {
          color: '#ffffff',
        },
      },
      regions: [
        {
          name: '南海诸岛',
          label: {
            show: false,
          },
          itemStyle: {
            opacity: 0,
          },
        },
      ],
    },
    series: [
      //地图
      {
        name: 'mapSer',
        type: 'map',
        geoIndex: 0,
        data: props.data.data,
        select: {
          disabled: true,
        },
      },
    ],
  }
  return opts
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
