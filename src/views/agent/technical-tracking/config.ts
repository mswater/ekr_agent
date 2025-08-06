import type { Component, Ref } from 'vue'
import { markRaw, ref } from 'vue'
import { formPunchData, formattedPunchData } from './formatterData'
import { colorList, configColorsList } from '../base-charts/constant'
import { uuid } from '@/utils'
import { uniqBy } from 'lodash-es'

import {
  TopLineChart,
  SimpleBar,
  LinePenChart,
  MixLineBar,
  TreeMapChart,
  PunchCardChart,
  GraphEChart,
  PieChart,
  LineChart,
  WorldHotChart,
  MixLineBarStack,
  WorldChart,
} from '../base-charts/index'

// 图表类型定义
type ChartType =
  | 'mBar'
  | 'table'
  | 'sLine'
  | 'punch'
  | '3dPunch'
  | 'xBar'
  | 'yBar'
  | 'mPie'
  | 'radar'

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
  TopLineChart: markRaw(TopLineChart),
  SimpleBar: markRaw(SimpleBar),
  LinePenChart: markRaw(LinePenChart),
  MixLineBar: markRaw(MixLineBar),
  TreeMapChart: markRaw(TreeMapChart),
  PunchCardChart: markRaw(PunchCardChart),
  GraphEChart: markRaw(GraphEChart),
  PieChart: markRaw(PieChart),
  LineChart: markRaw(LineChart),
  WorldHotChart: markRaw(WorldHotChart),
  MixLineBarStack: markRaw(MixLineBarStack),
  WorldChart: markRaw(WorldChart),
}

export const chartsConfig: Ref<ChartConfig[]> = ref<ChartConfig[]>([
  {
    title: '学术研究趋势',
    type: 'AcademicTrend',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.TopLineChart,
    formatter: (data: any) => {
      return data || []
    },
  },
  {
    title: '论文作者TOP10',
    type: 'AuthorTop',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barChartData = reactive({
        stack: '',
        xName: '',
        yName: '发文数量',
        barData: [
          {
            name: '发文数量',
            data: data.data.map((item: any) => item.value[0]),
          },
        ],
        xData: data.data.map((item: any) => item.name),
      })
      return barChartData
    },
  },
  {
    title: '论文发表机构TOP10',
    type: 'OrgTop',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barChartData = reactive({
        stack: '',
        xName: '',
        yName: '发文数量',
        barData: [
          {
            name: '发文数量',
            data: data.data.map((item: any) => item.value[0]),
          },
        ],
        xData: data.data.map((item: any) => item.name),
      })
      return barChartData
    },
  },
  {
    title: '技术生命周期',
    type: 'LifeCycle',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.LinePenChart,
    formatter: (data: any) => {
      return (
        data.lifeCycle || {
          data: [],
          years: [],
        }
      )
    },
  },
  {
    title: '专利趋势',
    type: 'Trend',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.MixLineBar,
    formatter: (data: any) => {
      const chartData = {
        xName: '申请年',
        xData: [],
        barData: [],
        legendData: [],
        lineData: [],
      }
      const { xData, barData, lineData, legendData } = data
      chartData.xData = xData || []
      chartData.barData = barData || []
      lineData.forEach((item: any) => {
        chartData.lineData.push(Number(item.split('%')[0]))
      })
      chartData.legendData = legendData || []

      return { ...chartData }
    },
  },
  {
    title: '技术构成分析',
    type: 'TchConstitute',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.TreeMapChart,
    formatter: (data: any) => {
      const chartData = [] as any[]
      const parentNodeResult = {} as any
      data.dataResult.forEach((item: any) => {
        chartData.push({
          name: item.patentClassify,
          value: Number(item.count),
          description: item.description,
        })
        parentNodeResult[item.patentClassify] = item.description
      })

      return {
        data: chartData,
        parentNodeResult,
      }
    },
  },
  {
    title: '核心技术主要申请人',
    type: 'Applicant',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const { xAxis, yAxis, patentClaDesc } = data

      const punchChartData = {
        yName: '',
        xName: '分类号',
        xData: [] as any,
        yData: [] as any,
        data: [] as any,
        legendData: [] as any,
        patentClaDesc: {},
      }

      const { yAxisData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'patentClassify', yKey: 'name' },
        { yName: '申请人', xName: '分类号', colTit: '申请人' }
      )

      punchChartData.legendData = Object.keys(yAxis)
      punchChartData.yData = Object.keys(yAxis)
      punchChartData.xData = xAxis
      punchChartData.patentClaDesc = patentClaDesc || {}

      const punchObj: any = {}

      for (const key in yAxisData) {
        yAxisData[key].map((item: any) => {
          const yi = punchChartData.legendData?.findIndex((ite: any) => item.name === ite)
          const xi = xAxis?.findIndex((ite: any) => item.patentClassify === ite)
          if (punchObj[key]) {
            punchObj[key].push([xi, yi, Number(item.count)])
          } else {
            punchObj[key] = [[xi, yi, Number(item.count)]]
          }
        })
      }

      punchChartData.data = []
      for (const key in punchObj) {
        punchChartData.data.push({
          name: key,
          data: punchObj[key],
        })
      }

      return { ...punchChartData }
    },
  },
  {
    title: '发明人团队分析',
    type: 'Inventor',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.GraphEChart,
    formatter: (data: any) => {
      const { nodes, links } = data
      const graphData = reactive({
        nodes: [] as any[],
        links: [],
      })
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

      return { ...graphData }
    },
  },
  {
    title: '期刊发文总量',
    type: 'JournalTotal',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
  },
  {
    title: '近5年增长率',
    type: 'GrowthRate',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
  },
  {
    title: '国内期刊发文关键词分析',
    type: 'JournalKeyword',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barData = data[0].data
      const barChartData = reactive({
        stack: '',
        xName: '',
        yName: '发文数量',
        barData: [
          {
            name: '发文数量',
            data: barData.map((item: any) => item.count),
          },
        ],
        xData: barData.map((item: any) => item.name),
      })
      return barChartData
    },
  },
  {
    title: '国际期刊发文关键词分析',
    type: 'InterJournalKeyword',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barData = data[0].data
      const barChartData = reactive({
        stack: '',
        xName: '',
        yName: '发文数量',
        barData: [
          {
            name: '发文数量',
            data: barData.map((item: any) => item.count),
          },
        ],
        xData: barData.map((item: any) => item.name),
      })
      return barChartData
    },
  },
  {
    title: '申请人国别专利趋势',
    type: 'ApplicantCountry',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.MixLineBarStack,
    formatter: (data: any) => {
      const chartData = {
        xName: '申请年',
        xData: [],
        legendData: [],
        barData: [],
        barData2: [],
        lineData: [],
        lineData2: [],
      }
      const { xData, barData, barData2, lineData, lineData2, legendData } = data
      chartData.xData = xData || []
      chartData.barData = barData || []
      chartData.barData2 = barData2 || []
      lineData.forEach((item: any) => {
        chartData.lineData.push(Number(item.split('%')[0]))
      })
      lineData2.forEach((item: any) => {
        chartData.lineData2.push(Number(item.split('%')[0]))
      })
      chartData.legendData = legendData || []

      return { ...chartData }
    },
  },
  {
    title: '专利国别分布',
    type: 'Country',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.PieChart,
  },
  {
    title: '专利权力局分布',
    type: 'Power',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.PieChart,
  },
  {
    title: '世界地图',
    type: 'MapHot',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.WorldChart,
    formatter: (data: any) => {
      return {
        data: data || [],
      }
    },
  },
  {
    title: '技术发展趋势',
    type: 'TechnologyTrend',
    key: '',
    chartTypes: [],
    dec: '',
    component: chartComponents.LineChart,
    formatter: (data: any) => {
      return data || []
    },
  },
])
