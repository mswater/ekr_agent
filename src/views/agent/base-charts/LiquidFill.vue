<!--
 * @Description:
 * @Author: Ma MengRu
 * @Date: 2024-12-04 11:20:14
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:10
-->
<template>
  <n-spin :show="isSetLoading">
    <div @click="onClick" class="chart" ref="fillChartRef"></div>
    <!-- <EkrEmptyList
      url="/images/report-empty.png"
      w="207px"
      h="150px"
      description=""
      v-else
      :loading="loading"
    ></EkrEmptyList> -->
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama/index'
import * as echarts from 'echarts'
import { debounce } from 'lodash-es'
import { colorList, configColorsList } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)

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

const fillChartRef = ref()
const chartRef = ref<any>(null)
const emit = defineEmits(['click'])

const centerData = (index: number, isTit?: boolean) => {
  const len = props.data.data?.length
  let left = '50%'
  switch (len) {
    case 1:
      left = '50%'
      break
    case 2:
      left = index * 50 + 25 + '%'
      break
    case 3:
      left = index * 33.33 + 16.66 + '%'
      break
    case 4:
      left = index * 25 + 12.5 + '%'
      break
    case 5:
      left = index * 20 + 10 + '%'
      break
    case 6:
      left = index * 16.66 + 8.33 + '%'
      break
    case 7:
      left = index * 14.28 + 7.14 + '%'
      break
    case 8:
      left = index * 12.5 + 6.25 + '%'
      break
    case 9:
      left = index * 11.11 + 5.56 + '%'
      break
    case 10:
      left = index * 10 + 5 + '%'
      break
  }
  if (isTit) return left
  return [left, '50%']
}

const drawEcharts = async () => {
  let seriesArr: any = []
  let titleArr: any = []
  let colors: any = [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList]

  props.data.data.forEach((item: any, index: number) => {
    titleArr.push({
      text: item.name,
      left: centerData(index, true),
      top: '65%',
      textAlign: 'center',
      textStyle: {
        fontWeight: 'normal',
        fontSize: '16',
        color: colors[index],
        textAlign: 'center',
        width: 150,
        overflow: 'truncate',
      },
      formatter: function (name: any) {
        return name.length > 8 ? name.substr(0, 8) + '...' : name
      },
    })
    seriesArr.push({
      name: item.name,
      type: 'pie',
      clockWise: false,
      radius: props.data.data?.length >= 10 ? [45, 55] : [50, 60],
      itemStyle: {
        normal: {
          color: colors[index],
          shadowColor: colors[index],
          shadowBlur: 0,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
        },
      },
      hoverAnimation: false,
      center: centerData(index),
      data: [
        {
          value: item.value,
          label: {
            normal: {
              formatter: function (params: any) {
                return params.value + '%'
              },
              position: 'center',
              show: true,
              textStyle: {
                fontSize: '20',
                fontWeight: 'bold',
                color: colors[index],
              },
            },
          },
        },
        {
          value: 100 - item.value,
          name: 'invisible',
          itemStyle: {
            normal: {
              color: '#dfeaff',
            },
            emphasis: {
              color: '#dfeaff',
            },
          },
        },
      ],
    })
  })
  let option = {
    backgroundColor: '#fff',
    title: titleArr,
    series: seriesArr,
  }

  return option
}

const initChart = () => {
  nextTick(async () => {
    if (chartRef.value) chartRef.value.clear()
    chartRef.value = markRaw(echarts.init(fillChartRef.value))
    const option = await drawEcharts()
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
onMounted(() => {})

defineExpose({
  initChart,
  chartRef,
})
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
