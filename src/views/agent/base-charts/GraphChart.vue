<!--
 * @Description: 关系图
 * @Author: Ma MengRu
 * @Date: 2024-03-25 09:08:14
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 16:08:36
-->
<template>
  <n-spin :show="isSetLoading">
    <v-chart
      ref="chartRef"
      class="chart"
      v-if="data.nodes.length"
      :option="option"
      @click="onClick"
      autoresize
    />
    <EkrEmptyList
      w="207px"
      h="150px"
      description=""
      url="/images/report-empty.png"
      v-else
      :loading="loading"
    ></EkrEmptyList>
  </n-spin>
</template>

<script lang="ts" setup>
import { usePanoramaStore } from '@/stores/panporama/index'
import { GraphChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { debounce } from 'lodash-es'
import VChart from 'vue-echarts'
use([TitleComponent, TooltipComponent, GraphChart, CanvasRenderer])
const emit = defineEmits(['click'])
const panoramaStore = usePanoramaStore()
const { chartConfig, isSetLoading } = toRefs(panoramaStore)
const chartRef = ref()

defineExpose({ chartRef })
const props = defineProps({
  data: {
    type: Object as any,
    default: () => ({
      nodes: [],
      links: [],
    }),
  },
  centerNodes: {
    type: Array as any,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})
const option: any = computed(() => {
  const links = props.data.links.map((item: any) => {
    let isBothWay = false
    const fil = props.data.links.filter((link: any) => {
      return link.source == item.target && link.target == item.source
    })
    if (fil.length) {
      isBothWay = true
    } else {
      isBothWay = false
    }
    return {
      source: item.source,
      target: item.target,
      value: item.relation,
      label: {
        show: true,
      },
      lineStyle: isBothWay
        ? {
            curveness: 0.2,
          }
        : null,
    }
  })

  const nodes = props.data.nodes.map((item: any) => {
    return {
      ...item,
      symbolSize: props.centerNodes?.includes(item.name) ? 35 : 30,
    }
  })

  let opt = {
    tooltip: {
      formatter: (params: any) => {
        if (params.dataType === 'edge') {
          return ''
        } else {
          return `${params.data.label}:${params.data.count}`
        }
      },
    },
    selectedMode: 'false',
    animationDuration: 1500,
    animationEasingUpdate: 'quinticInOut',
    series: [
      {
        type: 'graph',
        // hoverAnimation: true,
        layout: 'force',
        force: {
          repulsion: 300,
          edgeLength: 150,
        },
        draggable: true,
        roam: true,
        scaleLimit: {
          //所属组件的z分层，z值小的图形会被z值大的图形覆盖
          min: 0.5, //最小的缩放值
          max: 9, //最大的缩放值
        },
        symbol: 'circle',
        edgeSymbol: ['', 'arrow'],
        symbolSize: 30,
        edgeSymbolSize: 10,
        edgeLabel: {
          show: false,
          fontSize: 10,
          formatter: '{c}',
        },
        lineStyle: {
          width: 1,
          curveness: 0,
          type: 'solid',
          color: '#53A0FF',
        },
        itemStyle: {
          color: (params: any) => {
            if (props.centerNodes?.includes(params.data.name)) {
              return '#43B74B'
            }
            return '#1976D2'
          },
        },
        label: {
          show: true,
          fontSize: chartConfig.value.dataSize,
          position: 'bottom',
          formatter: (params: any) => {
            return params.data.label
          },
          width: 80,
          overflow: 'truncate',
        },
        data: nodes,
        links,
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
