<!--
 * @Description: 世界地图
 * @Author: liqingying
 * @Date: 2024-06-03 16:57:47
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:53:27
-->
<template>
  <n-spin :show="isSetLoading">
    <div
      v-if="data.data.length"
      @click="onClick"
      class="world-chart chart-box"
      ref="wordChartRefs"
    ></div>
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
import { getPublicData } from '@/api/common-api'
import { usePanoramaStore } from '@/stores/panporama/index'
import * as turf from '@turf/turf'
import * as echarts from 'echarts'
import { debounce } from 'lodash-es'
const panoramaStore = usePanoramaStore()
const { isSetLoading } = toRefs(panoramaStore)

const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({} as any),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const wordChartRefs = ref()
const chartRef = ref<any>(null)
const emit = defineEmits(['click'])

// 获取scatter坐标数据
const geoCoordMap = {} as any
const convertData = (data: any[]) => {
  const res = []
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

const drawEchart = async () => {
  let option = {}
  const res = await getPublicData('json/world.zh.json')
  if (res.status == 200 && res.statusText === 'OK') {
    echarts.registerMap('world', res.data as any)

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

    const values = props.data.data?.map((item: { value: number }) => item.value)
    let total = 0
    values.forEach((value: number) => {
      total += value
    })
    let resData = []
    if (props.data.valueType === 'percentage') {
      resData = props.data.data?.map((item: { name: string; code: string; value: number }) => {
        return {
          name: item.name,
          code: item.code,
          value: (item.value / total).toFixed(2),
        }
      })
    } else {
      resData = props.data.data
    }

    option = {
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params: any) => {
          if (params.name == '中国') {
            let str = `<p style="font-size:16px;font-weight:bold;margin-bottom:5px;">中国：${
              params.value ? params.value : 0
            }</p>`
            params.data.containArea?.map((item: any) => {
              str += `<p style="font-size:12px;">${item.name}  ${item.code}：${item.value || 0}</p>`
            })
            return str
          }
          if (params.seriesIndex === 1) {
            return `<p style="font-size:12px;">${params.name} ${params.data.code || ''}：${
              params.value ? params.value[2] : 0
            }</p> `
          } else {
            return `<p style="font-size:12px;">${params.name} ${params.data.code || ''}：${
              params.value || 0
            }</p> `
          }
        },
      },
      visualMap: {
        show: true,
        min: 0,
        max: values.length ? Math.max(...values) : 100,
        left: 'left',
        top: 'bottom',
        text: ['高', '低'], // 文本，默认为数值文本
        realtime: true,
        calculable: true,
        seriesIndex: [0],
        inRange: {
          color: ['#f2f7fc', '#b4d5f9', '#1976D2'],
        },
      },
      geo: {
        show: true,
        map: 'world',
        roam: false,
        zoom: 1,
      },
      series: [
        {
          name: props.data.yName || '',
          type: 'map',
          map: 'world',
          geoIndex: 0,
          data: resData,
        },
        {
          name: props.data.yName || '',
          type: 'scatter',
          coordinateSystem: 'geo',
          symbol: 'rect',
          symbolSize: (val: any, params: any) => {
            const font = {
              fontSize: 12,
            }
            const str = `${params.name}：${params.value[2]}`
            return [font.fontSize * str.length, font.fontSize + 10]
          },
          label: {
            normal: {
              show: true,
              formatter: (params: any) => {
                return `${params.name}：${params.value[2]}`
              },
            },
          },
          tooltip: {
            trigger: 'item',
            confine: true,
            formatter: (params: any) => {
              if (params.name == '中国') {
                let str = `<p style="font-size:16px;font-weight:bold;margin-bottom:5px;">中国：${
                  params.value[2] || 0
                }</p>`
                params.data.containArea?.map((item: any) => {
                  str += `<p style="font-size:12px;">${item.name}  ${item.code}：${
                    item.value || 0
                  }</p>`
                })
                return str
              }
              if (params.seriesIndex === 1) {
                return `<p style="font-size:12px;">${params.name} ${params.data.code || ''}：${
                  params.value ? params.value[2] : 0
                }</p> `
              } else {
                return `<p style="font-size:12px;">${params.name} ${params.data.code || ''}：${
                  params.value || 0
                }</p> `
              }
            },
          },
          itemStyle: {
            normal: {
              color: '#fff', // 标志颜色
            },
          },
          zlevel: 6,
          data: convertData(resData),
        },
      ],
    }
  }

  return option
}

const initChart = () => {
  nextTick(async () => {
    if (chartRef.value) chartRef.value.clear()
    chartRef.value = markRaw(echarts.init(wordChartRefs.value))
    const option = await drawEchart()
    chartRef.value.setOption(option, true)
    window.addEventListener(
      'resize',
      debounce(() => {
        chartRef.value.resize()
      }, 300)
    )
  })
}

const route = useRoute()
const onClick = debounce(() => {
  chartRef.value.on('click', (params: any) => {
    if (route.path.includes('/panorama')) emit('click', params)
  })
}, 500)

onMounted(() => {
  initChart()
})

defineExpose({
  initChart,
  chartRef,
})
</script>

<style lang="less" scoped>
.chart-box {
  height: 550px;
  color: #b4d5f9;
}
</style>
