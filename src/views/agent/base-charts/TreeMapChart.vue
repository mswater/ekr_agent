<!--
 * @Description: 矩形树状图
 * @Author: Chen Fengtao
 * @Date: 2023-08-03 15:10:35
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:50:01
-->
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
import { TreemapChart } from 'echarts/charts'
import {
  GraphicComponent,
  GridComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
import { colorList, configColorsList } from './constant'
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
use([
  CanvasRenderer,
  TreemapChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  GraphicComponent,
])

const emit = defineEmits(['click'])

const props = defineProps({
  data: {
    required: true,
    type: Object as any,
    default: () => ({
      data: [],
      parentNodeResult: [],
    }),
  },
  seriesName: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
})
const chartRef = ref()

defineExpose({ chartRef })
const option = computed(() => {
  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    backgroundColor: '#fff',
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: (params: any) => {
        const { name, value } = params.data
        let str = `专利数量：${value}<br/>`
        if (props.data.parentNodeResult[name]) {
          str += `<p style="width:200px;white-space:wrap;word-break:break-all;">${props.data.parentNodeResult[name]}</p>`
        }

        return str
      },
    },
    grid: {
      left: '2%',
      right: '5%',
      top: '10%',
      bottom: '0%',
    },
    calculable: true,
    series: [
      {
        name: props.seriesName,
        type: 'treemap',
        data: props.data.data,
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          position: 'insideTopLeft',
          align: 'left',
          formatter: (params: any) => {
            const { name, value, description } = params.data
            return name + '\n\n' + description + '\n\n' + '专利数量：' + value
          },
        },
        roam: false,
        width: '100%',
        height: '100%',
        nodeClick: false,
        breadcrumb: {
          show: false,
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
</script>

<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
