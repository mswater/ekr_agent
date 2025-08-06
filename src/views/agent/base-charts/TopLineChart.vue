<!--
 * @Description: 行业信息-顶部-折线图
 * @Author: Wu Fengmin
 * @Date: 2023-07-26 15:43:24
 * @LastEditors: liqingying
 * @LastEditTime: 2025-05-12 14:10:18
-->
<template>
  <n-spin :show="isLoading">
    <!-- <h2 class="title">{{ props.title }}</h2> -->
    <v-chart ref="chartRef" class="top-chart" :option="option" autoresize />
  </n-spin>
</template>
<script setup lang="ts">
import { LineChart } from 'echarts/charts'
import {
  DatasetComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'
import { useTopLineOptions } from '../hooks/useEchartsOpts'
use([
  CanvasRenderer,
  GraphicComponent,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DatasetComponent,
])
const props = defineProps<{ data: Array<Array<string>> }>()
const isLoading = ref(false)
const option = ref({})

const chartRef = ref()
defineExpose({ chartRef })

watch(
  () => props.data,
  () => {
    option.value = useTopLineOptions(props.data)
  },
  { immediate: true }
)
</script>
<style scoped lang="less">
@import url(../styles/chartStyle.less);
</style>
