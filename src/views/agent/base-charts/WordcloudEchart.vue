<!--
 * @Description: 词云
 * @Author: Ma MengRu
 * @Date: 2024-03-26 11:11:44
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-25 17:45:15
-->

<template>
  <v-chart autoresize ref="tempChartRef" :option="wordCloudOptions" class="chart" />
</template>

<script lang="ts">
import { useWordCloudOptions } from '@/components/hooks/useChartsOptions'
import 'echarts-wordcloud'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { defineExpose } from 'vue'
import VChart from 'vue-echarts'
import type { IWordCloudProps } from './types'
use([CanvasRenderer, GridComponent, TooltipComponent])

export default defineComponent({
  name: 'EkrWordCloud',
  props: {
    data: {
      required: true,
      type: Object as PropType<IWordCloudProps>,
    },
  },
  components: {
    VChart: VChart as typeof VChart,
  },
  setup(props, { emit }) {
    const chartRef = ref()
    const tempChartRef = ref()
    const wordCloudOptions = computed(() => {
      return useWordCloudOptions(props.data)
    })

    const { ctx } = getCurrentInstance() as any

    onMounted(() => {
      chartRef.value = tempChartRef.value.chart
      ctx.$refs.tempChartRef.chart.on('click', (param: any) => {
        emit('click', param.data)
      })
    })

    defineExpose({ chartRef })

    return {
      chartRef,
      tempChartRef,
      wordCloudOptions,
    }
  },
})
</script>
<style scoped lang="less">
.chart {
  height: 550px;
}
</style>
