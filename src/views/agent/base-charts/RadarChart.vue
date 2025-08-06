<!--
 * @Description:雷达图
 * @Author: Ma MengRu
 * @Date: 2023-11-21 14:08:25
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 14:49:46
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
import { RadarChart } from 'echarts/charts'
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
use([CanvasRenderer, RadarChart, TitleComponent, TooltipComponent, GridComponent, GraphicComponent])

const emit = defineEmits(['click'])

const chartRef = ref()

defineExpose({ chartRef })

const props = defineProps({
  data: {
    required: true,
    type: Object as PropType<{
      data: any[]
      indicator: any[]
      legend?: any
    }>,
    default: () => ({ data: [], indicator: [] }),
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

const option = computed(() => {
  let opt = {
    color: [...configColorsList[chartConfig.value.colorIndex].colors, ...colorList],
    legend: {
      show: true,
      data: props.data.legend,
      bottom: 10,
      textStyle: {
        width: 100,
        overflow: 'truncate',
        fontSize: chartConfig.value.legendSize,
      },
    },
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: function (params: any) {
        console.log(params, 'params')
        let str =
          `<div style="font-size:14px;font-weight:bold;color:#333333;">` + params.name + `</div>`

        params.value.forEach((item: any, index: number) => {
          str +=
            '<p style="display:flex;align-items:center;line-height:24px;"><span style="margin-left:-5px;margin-bottom:5px;font-size:40px;margin-right:10px;color:' +
            params.color +
            ';">·</span><span style="font-size:14px;color:#333333;">' +
            props.data.indicator[index].name +
            '  :    ' +
            item +
            '</span></p>'
        })
        return str
      },
    },
    radar: {
      indicator: props.data.indicator,
      radius: '55%',
      center: ['50%', '50%'],
      name: {
        textStyle: {
          fontSize: '12',
        },
        formatter: function (params: any) {
          return params.slice(0, 6) + '\n' + params.slice(6, params.length)
        },
      },
    },
    series: [
      {
        name: props.seriesName,
        type: 'radar',
        data: props.data.data,
        label: {
          show: chartConfig.value.isShowData,
          fontSize: chartConfig.value.dataSize,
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
