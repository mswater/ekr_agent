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
import worldJson from '../js/world.zh.json'
import * as echarts from 'echarts'
import * as turf from '@turf/turf'

const panoramaStore = usePanoramaStore()
const { isSetLoading } = toRefs(panoramaStore)

use([
  TooltipComponent,
  GeoComponent,
  VisualMapComponent,
  CanvasRenderer,
  UniversalTransition,
  MapChart,
])

registerMap('world', worldJson as any)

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

const geoCoordMap = {} as any
const mapFeatures = echarts.getMap('world').geoJson.features
mapFeatures.forEach((v: any) => {
  // 地区经纬度
  if (v.type === 'Feature' && v.properties.name) {
    if (typeof v.geometry.coordinates[0][0][0] === 'number') {
      geoCoordMap[v.properties.name] = turf.centroid(v).geometry.coordinates
    } else {
      const areas = v.geometry.coordinates.map((item: any) => {
        return turf.area(turf.polygon(item))
      })
      const maxArea = Math.max(...areas)
      const maxAreaIndex = areas.indexOf(maxArea)
      geoCoordMap[v.properties.name] = turf.centroid(
        turf.polygon(v.geometry.coordinates[maxAreaIndex])
      ).geometry.coordinates
    }
  }
})
const convertData = (data: any[]) => {
  const res = [] as any[]
  for (let i = 0; i < data.length; i++) {
    const geoCoord = geoCoordMap[data[i].name]
    if (geoCoord) {
      res.push({
        name: data[i].name,
        code: data[i].code,
        containArea: data[i]?.containArea || [],
        value: geoCoord.concat(data[i].value),
      })
    }
  }
  return res
}

const option = computed(() => {
  let maxVal = 0
  props.data.data.map((item: any) => {
    if (item.value > maxVal) {
      maxVal = item.value
    }
  })
  const opts = {
    title: {
      left: 'center',
      textStyle: {
        color: '#fff',
      },
    },
    backgroundColor: '#404a59',
    grid: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    },
    tooltip: {
      show: true,
    },
    visualMap: {
      min: 0,
      max: maxVal,
      splitNumber: 5,
      inRange: {
        color: ['#d94e5d', '#eac736', '#50a3ba'].reverse(),
      },
      textStyle: {
        color: '#fff',
      },
    },
    geo: {
      show: true,
      map: 'world',
      label: {
        emphasis: {
          show: false,
        },
      },
      roam: true,
      itemStyle: {
        normal: {
          areaColor: '#323c48',
          borderColor: '#111',
        },
        emphasis: {
          areaColor: '#2a333d',
        },
      },
    },
    series: [
      // {
      //   name: '世界地图',
      //   type: 'map',
      //   map: 'world',
      //   geoIndex: 0,
      //   data: props.data.data,
      // },
      {
        name: '专利数',
        type: 'heatmap',
        coordinateSystem: 'geo',
        data: convertData(props.data.data),
        // tooltip: {
        //   show: true,
        //   formatter: (params: any) => {
        //     return `${params.name}:${params.value[2]}`
        //   },
        // },
      },
      {
        name: '专利数',
        type: 'scatter',
        coordinateSystem: 'geo',
        symbol: 'rect',
        symbolSize: (val: any, params: any) => {
          const str = `${params.name}:${params.value[2]}`
          return [12 * str.length, 12 + 10]
        },
        tooltip: {
          show: true,
          formatter: (params: any) => {
            return `${params.name}:${params.value[2]}`
          },
        },
        label: {
          normal: {
            show: true,
            formatter: (params: any) => {
              return `${params.name}:${params.value[2]}`
            },
          },
        },
        itemStyle: {
          opacity: 0,
        },
        zlevel: 6,
        data: convertData(props.data.data),
      },
    ],
  }
  return opts
})

const route = useRoute()
const onClick = debounce((params: any) => {
  if (route.path.includes('/panorama')) emit('click', params)
}, 500)

onMounted(() => {
  console.log(convertData(props.data.data))
})
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
