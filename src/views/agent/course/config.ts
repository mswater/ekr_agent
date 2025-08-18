import type { Component, Ref } from 'vue'
import { markRaw, ref } from 'vue'
import { formPunchData, formattedPunchData } from './formatterData'

import {
  HorizontalBar,
  LineStack,
  MixLineBar,
  PunchCardChart,
  SimpleBar,
  PieChart,
  TreeMapChart,
  GraphEChart,
} from '../base-charts/index'
import { uuid } from '@/utils'
import { cloneDeep, uniqBy } from 'lodash-es'

// 图表类型定义
type ChartType =
  | 'mBar'
  | 'table'
  | 'sLine'
  | 'punch'
  | 'xBar'
  | 'yBar'
  | 'pie'
  | 'sLBar'
  | 'treeMap'
  | 'graph'

// 配置项接口定义
interface ChartConfig {
  title: string
  type: string
  key: string
  chartTypes: ChartType[]
  dec: string
  component: Component
  analysisText?: string | null
  formatter?: (data: any) => any
}

// 预处理图表组件
const chartComponents = {
  SimpleBar: markRaw(SimpleBar),
  MixLineBar: markRaw(MixLineBar),
  PunchCardChart: markRaw(PunchCardChart),
  HorizontalBar: markRaw(HorizontalBar),
  LineStack: markRaw(LineStack),
  PieChart: markRaw(PieChart),
  TreeMapChart: markRaw(TreeMapChart),
  GraphEChart: markRaw(GraphEChart),
}

export const chartsConfig: Ref<ChartConfig[]> = ref<ChartConfig[]>([
  // {
  //   title: '整体概况',
  //   key: 'AREA_PATENT_GENERAL',
  //   type: 'PatentGeneral',
  //   component: null,
  //   chartTypes: [],
  //   dec: '',
  // },
  {
    title: '专利趋势',
    type: 'Trend',
    key: 'AREA_PATENT_DEVELOP_TREND',
    chartTypes: ['sLBar', 'table'],
    dec: '分析该区域内专利的申请趋势。其中专利授权率表明申请的有效率以及最终获得授权的提交申请成功率。蓝色代表申请总量，绿色表示当前时间段申请专利的被授权量。</br>示例：如果 2012 年专利申请在 2014年获得授权，授予的专利将在 2012 年专利申请中以绿色显示。',
    component: chartComponents.MixLineBar,
    formatter: (data: any) => {
      const chartData: any = reactive({
        xName: '申请年',
        xData: [],
        barData: [],
        legendData: [],
        lineData: [],
      })
      chartData.lineData = []
      const { xData, barData, lineData, legendData } = data
      //
      chartData.xData = xData || []
      chartData.barData = barData || []
      lineData.forEach((item: any) => {
        chartData.lineData.push(Number(item.split('%')[0]))
      })
      chartData.legendData = legendData || []
      return chartData
    },
  },
  {
    title: '专利类型',
    type: 'PatentType',
    key: 'AREA_PATENT_TYPE_RATIO',
    chartTypes: ['pie', 'table'],
    dec: '专利类型的分布反映该区域的申请人专注于保护创新的功能还是外观。其中，通常情况下，发明专利相对于实用新型的占比，反映该领域的创新程度高低。',
    component: chartComponents.PieChart,
    formatter: (data: any) => {
      const chartData = ref([])
      chartData.value = cloneDeep(data.data)
      let count = 0
      chartData.value.forEach((item: any) => {
        count += item.value
      })
      return chartData
    },
  },
  {
    title: '技术构成分析',
    type: 'TchStructure',
    key: 'PANORAMIC_TEC_ANALYSIS',
    chartTypes: ['treeMap', 'pie', 'xBar', 'table'],
    dec: '分析该区域内主要技术分支的占比情况。可以帮助了解各技术分支的创新热度，以及当前技术布局的空白点可能是潜在机会',
    component: chartComponents.TreeMapChart,
    formatter: (data: any) => {
      const treeMapData = reactive({
        data: [],
        parentNodeResult: [],
      })
      const { dataResult, parentNodeResult, classifiesDTO } = data
      treeMapData.parentNodeResult = parentNodeResult
      treeMapData.data = dataResult.map((item: any) => {
        item.name = item.patentClassify
        item.value = item.count
        return item
      })
      return treeMapData
    },
  },
  // {
  //   title: '重要技术分支地区分布',
  //   type: 'TchBranchArea',
  //   key: 'AREA_MAIN_TEC_AREA',
  //   chartTypes: ['mBar', 'table'],
  //   dec: '分析重要技术在该区域内不同地区分布情况。可以帮助了解不同地域对不同技术的侧重关注情况。',
  //   component: chartComponents.SimpleBar,
  //   formatter: (data: any) => {
  //     let punchChartData = reactive({
  //       yName: '受理局',
  //       xData: [] as any,
  //       yData: [] as any,
  //       data: [] as any,
  //       patentClaDesc: {},
  //     })
  //     const barChartData: any = ref([])
  //     const { xAxis, yAxis, patentClaDesc } = data
  //     const { punchData, barData } = formattedPunchData(
  //       xAxis,
  //       yAxis,
  //       { xKey: 'patentClassify', yKey: 'countryName' },
  //       { yName: '受理局', xName: '分类号', colTit: '分类号', patentClaDesc, isReverse: true }
  //     )
  //     punchChartData = punchData
  //     punchChartData.patentClaDesc = patentClaDesc || {}
  //     barChartData.value = barData
  //     return {
  //       xName: '分类号',
  //       xData: punchChartData.xData,
  //       barData: barChartData,
  //       patentClaDesc: punchChartData.patentClaDesc,
  //     }
  //   },
  // },
  {
    title: '重要技术分支主要申请人分布',
    type: 'TchBranchApp',
    key: 'AREA_CORE_TEC_APPLIER',
    chartTypes: ['punch', 'mBar', 'table'],
    dec: '分析该区域重要技术分支内领先公司的分布情况。可以寻找在不同技术领域的头部企业。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      let punchChartData = reactive({
        yName: '申请人',
        xData: [] as any,
        yData: [] as any,
        data: [] as any,
        patentClaDesc: {},
      })
      const { xAxis, yAxis, patentClaDesc } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'patentClassify', yKey: 'name' },
        { yName: '申请人', xName: '分类号', colTit: '分类号', patentClaDesc, isReverse: true }
      )
      punchChartData = punchData
      punchChartData.patentClaDesc = patentClaDesc || {}
      return punchChartData
    },
  },
  {
    title: '重要技术分支专利价值分布',
    type: 'TchBranchValue',
    key: 'AREA_TEC_PATENT_VALUE_DISTRIBUTION',
    chartTypes: ['xBar', 'table'],
    dec: '分析各技术分支内专利平均价值，帮助了解不同技术分支的专利发展情况。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const chartData = reactive({
        xName: '分类号',
        yName: '平均价值',
        xData: [],
        barData: [] as any,
        patentClaDesc: {},
      })
      const { xData, barData, legendData, classifyDict } = data
      chartData.patentClaDesc = classifyDict || {}
      chartData.xData = xData || []
      if (barData.length) {
        chartData.barData = barData.map((item: any, index: number) => {
          return {
            name: legendData[index],
            data: item,
          }
        })
      } else {
        chartData.barData = []
      }
      return chartData
    },
  },
  {
    title: '申请人专利数量排名',
    type: 'AppRank',
    key: 'PANORAMIC_APPLIER_PATENT_RANK',
    chartTypes: ['yBar', 'table'],
    dec: '该区域内哪些公司拥有的专利总量最多，帮助了解该区域内的龙头企业。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = reactive({
        name: '专利数量',
        xName: '专利数量',
        yAxisData: [] as any,
        data: [] as any,
      })
      const { dataResult } = data
      const barData = dataResult.map((item: any) => item.count)
      if (barData.length) {
        chartData.data = [
          {
            name: '专利数量',
            data: barData,
          },
        ]
      } else {
        chartData.data = []
      }

      chartData.yAxisData = dataResult.map((item: any) => item.name) || []
      return chartData
    },
  },
  {
    title: '主要申请人申请趋势',
    type: 'ApplicationTrends',
    key: 'AREA_MAIN_APPLY_TREND',
    chartTypes: ['sLine', 'punch', 'table'],
    dec: '分析主要申请人的申请趋势。帮助了解申请人在该区域的申请趋势变化。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = reactive({ xData: [] as any, data: [] as any })
      const { xAxis, yAxis } = data
      const { barData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'name' },
        { yName: '申请人', xName: '申请年', colTit: '申请人' }
      )
      chartData.xData = xAxis
      chartData.data = barData
      return chartData
    },
  },
  {
    title: '新进入者分析',
    type: 'EntrantsAnalysis',
    key: 'AREA_NEW_COMER',
    chartTypes: ['sLine', 'punch', 'table'],
    dec: '帮助了解该区域内的新进入者，这些新进入者表明了在该区域的新型竞争。与此同时，这些公司可以被视为有潜力的新兴企业。</br> 新进入者定义：仅在过去 5 年内才提交专利申请的申请人。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = reactive({ xData: [] as any, data: [] as any })
      const { xAxis, yAxis } = data
      const { barData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'name' },
        { yName: '申请人', xName: '申请年', colTit: '申请人' }
      )
      chartData.xData = xAxis
      chartData.data = barData
      return chartData
    },
  },
  {
    title: '发明人排名分析',
    type: 'InventorRank',
    key: 'PANORAMIC_INVENTOR_PATENT_RANK',
    chartTypes: ['yBar', 'table'],
    dec: '分析该区域内的主要发明人。有助于评估区域内的最佳人才。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const yAxisData: any = ref([])
      const barData: any = ref([])
      const { dataResult } = data
      yAxisData.value = dataResult.map((item: any) => item.name)
      barData.value = [
        {
          name: '专利数量',
          data: dataResult.map((item: any) => Number(item.count)),
        },
      ]
      return { name: '专利数量', xName: '专利数量', yAxisData, data: barData }
    },
  },
  {
    title: '发明人申请趋势',
    type: 'InventorTrend',
    key: 'AREA_INVENTER_APPLY_TREND',
    chartTypes: ['sLine', 'punch', 'table'],
    dec: '识别该区域内最近几年拥有很多专利申请的发明人，代表技术领域新兴或现有的人才。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = reactive({
        xData: [] as any,
        data: [] as any,
      })
      const { xAxis, yAxis } = data
      const { barData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'name' },
        { yName: '发明人', xName: '申请年', colTit: '发明人' }
      )
      chartData.xData = xAxis
      chartData.data = barData
      return chartData
    },
  },
  {
    title: '发明人团队分析',
    type: 'InventorAnalysis',
    key: 'AREA_INVENTER_TEAM',
    chartTypes: ['graph', 'table'],
    dec: '帮助了解该区域内的发明人团队，有助于评估区域内创新团队。',
    component: chartComponents.GraphEChart,
    formatter: (data: any) => {
      const graphData: any = reactive({
        nodes: [],
        links: [],
      })
      const { nodes, links, centerNodes } = data
      const nodeArr = nodes.map((item: any) => {
        return {
          ...item,
          uuid: uuid(),
          label: item.name,
          name: item.name,
        }
      })
      graphData.nodes = uniqBy([...nodeArr], 'name')
      graphData.links = links
        .sort((a: any, b: any) => b.relation - a.relation)
        .sort(
          (a: any, b: any) =>
            centerNodes.value?.indexOf(a.source) - centerNodes.value?.indexOf(b.source)
        )
      return graphData
    },
  },
  {
    title: '高价值专利占比',
    type: 'PatentHighValue',
    key: 'AREA_PATENT_HIGH_VALUE_PRO',
    chartTypes: ['sLBar', 'table'],
    dec: '统计历年高价值专利占比，帮助评估该技术领域的专利价值情况。',
    component: chartComponents.MixLineBar,
    formatter: (data: any) => {
      const sBarData = reactive({
        xName: '申请年',
        xData: [] as any,
        barData: [] as any,
        legendData: [] as any,
        lineData: [] as any,
      })
      const { xData, barData, lineData, legendData } = data
      sBarData.xData = xData || []
      sBarData.barData = barData || []

      sBarData.legendData = legendData || []

      lineData.forEach((item: any) => {
        sBarData.lineData.push(Number(item.split('%')[0]))
      })
      return sBarData
    },
  },
  {
    title: '专利价值分布',
    type: 'PatentValueDistribution',
    key: 'AREA_PATENT_VALUE_DISTRIBUTION',
    chartTypes: ['xBar', 'table'],
    dec: '通过统计不同级别专利价值的分布情况，评估该技术领域内专利强弱。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const chartData = reactive({
        xName: '价值区间',
        yName: '专利数量',
        xData: [],
        barData: [] as any,
      })
      chartData.xData = data.data?.map((item: any) => item.name) || []
      const hData = data.data?.map((item: any) => item.value)
      if (hData.length) {
        chartData.barData = [
          {
            name: '专利数量',
            data: hData,
          },
        ]
      } else {
        chartData.barData = []
      }
      return chartData
    },
  },
  {
    title: '产学研合作申请',
    type: 'IurCooperation',
    key: 'AREA_PATENT_IURCOOPERATION_APPLYNUMBER',
    chartTypes: ['xBar', 'table'],
    dec: '该区域内产学研合作情况分析。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const chartData = reactive({
        yName: '数量（件）',
        xName: '申请年',
        xData: [] as any,
        legendData: [] as any,
        barData: [] as any,
      })
      const { xData, barData, legendData } = data
      chartData.xData = xData
      const i = legendData.findIndex((item: any) => item == '专利数量')
      chartData.barData = [
        {
          name: '产学研合作申请量',
          data: barData[i].length ? barData[i] : [],
        },
      ]
      return chartData
    },
  },
  {
    title: '专利运营',
    type: 'PatentOperate',
    key: 'AREA_OPERATION_MODEL_ANALYSIS',
    chartTypes: ['xBar', 'table'],
    dec: '该区域的专利运营情况分析。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barChartData = reactive({
        yName: '运营次数',
        xName: '年份',
        xData: [] as any,
        legendData: [] as any,
        barData: [] as any,
      })
      // const { barData } = formPunchData(data, '类型')
      // barChartData = { ...barChartData, ...barData }
      barChartData.xData = data.data?.map((item: any) => item.name) || []
      const hData = data.data.map((item: any) => item.value)
      if (hData.length) {
        barChartData.barData = [
          {
            name: '运营次数',
            data: hData,
          },
        ]
      } else {
        barChartData.barData = []
      }
      return barChartData
    },
  },
])
