<!--
 * @Description: 饼图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 11:29:33
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:31
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      v-if="data.length"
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
import { PieChart } from 'echarts/charts'
import {
  GraphicComponent,
  GridComponent,
  LegendComponent,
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
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  GraphicComponent,
])

const emit = defineEmits(['click'])

const chartRef = ref()

defineExpose({ chartRef })

const props = defineProps({
  data: {
    required: true,
    type: Array as PropType<{ name: string; value: string | number }[]>,
    default: () => [],
  },
  seriesName: {
    type: String,
    default: '',
  },
  radius: {
    type: Array as any,
    default: () => ['40%', '60%'],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  legendShow: {
    type: Boolean,
    default: false,
  },
  patentClaDesc: {
    type: Object,
    default: () => {},
  },
})
const option = computed(() => {
  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    backgroundColor: '#fff',
    tooltip: {
      trigger: 'item',
      extraCssText: 'width:200px;',
      confine: true,
      formatter: (params: any) => {
        const { name, percent, marker } = params
        let str = ''
        if (props.patentClaDesc) {
          str =
            `${marker} ${name}</br>` +
            `<p style="width:180px;white-space:wrap;word-break:break-all;">${
              props.patentClaDesc[name] ?? ''
            }</p>` +
            `专利数量：${percent}%（${params.data.value}）`
        } else {
          str = `${marker} ${name}</br>` + `专利数量：${percent}%（${params.data.value}）`
        }
        return str
      },
    },
    legend: {
      show: props.legendShow || false,
      type: 'scroll',
      orient: 'vertical',
      left: 'right',
      top: 20,
      tooltip: {
        show: true,
        position: 'top',
        trigger: 'item',
        formatter: function (params: any) {
          const { name } = params
          let str = name
          if (props.patentClaDesc) {
            str += `:<p style="width:180px;white-space:wrap;word-break:break-all;">${
              props.patentClaDesc[name] ?? ''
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
    },

    calculable: true,
    series: [
      {
        name: props.seriesName,
        type: 'pie',
        radius: props.radius ? props.radius : ['60%', '80%'], // 判断环形图或饼图并自定义弧度
        center: ['50%', '50%'],
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
          position: 'outside',
          formatter: '{b}：\n{d}%({c})',
          padding: [20, 0],
          width: 200,
          overflow: 'truncate',
        },
        labelLine: {
          show: true,
          length: 30,
          length2: 50,
        },
        data: props.data,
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
