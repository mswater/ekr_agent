import type { Component, Ref } from 'vue'
import { markRaw, ref } from 'vue'
import { formPunchData, formattedPunchData } from './formatterData'
import { colorList, configColorsList } from '../base-charts/constant'

import {
  HorizontalBar,
  LineStack,
  LiquidFill,
  MixLineBar,
  PunchCardChart,
  RadarChart,
  Scatter3DChart,
  SimpleBar,
  PunchDataset,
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
  SimpleBar: markRaw(SimpleBar),
  MixLineBar: markRaw(MixLineBar),
  PunchCardChart: markRaw(PunchCardChart),
  PunchDataset: markRaw(PunchDataset),
  Scatter3DChart: markRaw(Scatter3DChart),
  HorizontalBar: markRaw(HorizontalBar),
  LiquidFill: markRaw(LiquidFill),
  RadarChart: markRaw(RadarChart),
  LineStack: markRaw(LineStack),
}

export const chartsConfig: Ref<ChartConfig[]> = ref<ChartConfig[]>([
  {
    title: '总申请量',
    type: 'TotalApply',
    key: 'COMPETITION_PATENT_APPLYNUMBER',
    chartTypes: ['mBar', 'table'],
    dec: '对比分析多个竞争对手总体专利布局的数量情况，帮助了解各竞争对手在技术上的投入高低。其中，PCT申请量在一定程度上反应企业在专利全球化布局的策略，通常数量越多，企业越注重全球化布局。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const { barData } = formPunchData(data)
      return barData
    },
  },
  {
    title: '专利趋势',
    type: 'Trend',
    key: 'COMPETITION_PATENT_DEVELOP_TREND',
    chartTypes: ['sLine', 'punch', 'mBar', 'table'],
    dec: '对比分析多个竞争对手的申请趋势。通过了解各竞争对手的专利申请的变化趋势，可以帮助分析竞争对手在专利的投入战略。一般情况下，申请量急剧上升代表企业在加大力度投入专利保护。',
    component: chartComponents.LineStack,
    formatter: (Data: any) => {
      const { barData } = formPunchData(Data)
      const barChartData = {
        xName: '申请年',
        stack: '',
        yName: '专利数量',
        ...barData,
      }
      return {
        xName: '申请年',
        data: barChartData.barData,
        xData: barChartData.xData,
      }
    },
  },
  {
    title: '简单法律状态',
    type: 'LawState',
    key: 'COMPETITION_PATENT_LEGAL_STATUS',
    chartTypes: ['mBar', 'punch', 'table'],
    dec: '通过对比分析多个企业所有专利当前的法律状态，帮助衡量该公司的专利活跃程度。通常情况下，审中状态的专利占比越大，反映该企业近期创新活力越高。其中，未确认状态为无数据的情况。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const { barData } = formPunchData(data)
      const barChartData = reactive({
        xName: '',
        stack: '',
        yName: '专利数量',
        ...barData,
      })
      return barChartData
    },
  },
  {
    title: '专利类型',
    type: 'PantyType',
    key: 'COMPETITION_PATENT_TYPE_RATIO',
    chartTypes: ['punch', 'mBar', 'table'],
    dec: '通过对比不同企业专利类型的分布，帮助分析不同企业是专注于保护创新的功能还是外观，通常发明专利和实用新型专利保护的是创新的功能，外观设计保护的是创新的外观。其中在保护创新的功能时，通常情况下，发明专利相对于实用新型专利的占比，反映该企业的创新程度高低。发明占比越高，则创新程度越高，反之，则企业改进性技术偏多。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const { punchData } = formPunchData(data)
      const punchChartData = reactive({
        yName: '',
        xName: '专利类型',
        ...punchData,
      })
      return punchChartData
    },
  },
  {
    title: '专利生产力分析',
    type: 'PatentProduction',
    key: 'COMPETITION_PATENT_PRODUCTIVITY_ANALYSIS',
    chartTypes: ['punch', 'table'],
    dec: '对比竞争对手有专利价值的专利授权量和发明人数，帮助评估竞争对手的专利生产力。',
    component: chartComponents.PunchDataset,
    formatter: (data: any) => {
      const { barData, legendData } = data
      const punchChartData = {
        yName: '专利授权量',
        xName: '发明人数',
        data: [],
        legendData: [],
      }
      punchChartData.data = legendData?.map((item: any, index: number) => {
        return {
          name: item,
          data: [barData[index]],
        }
      })
      punchChartData.legendData = legendData

      return { ...punchChartData }
    },
  },
  {
    title: '地域排名分析',
    type: 'RegionRank',
    key: 'COMPETITION_AREA_RANK',
    chartTypes: ['punch', 'table'],
    dec: '对比多个竞争对手在不同目标市场的专利布局情况。通过分析这些竞争对手在主要目标市场专利组合的布局强弱情况，一方面可以帮助了解自身所在主要市场的竞争力，另一方面也可以帮助判断是否有新的市场机会。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const { punchData } = formPunchData(data)
      const punchChartData = reactive({
        yName: '申请人',
        xName: '受理局',
        ...punchData,
      })
      return punchChartData
    },
  },
  {
    title: '地域分布趋势分析',
    type: 'RegionTrend',
    key: 'COMPETITION_AREA_TREND',
    chartTypes: ['3dPunch', 'table'],
    dec: '对比多个竞争对手在不同区域布局的变化趋势，可以帮助判断各竞争对手的目标市场变化情况，提前预判哪个区域有可能成为下一个市场竞争点。',
    component: chartComponents.Scatter3DChart,
    formatter: (data: any) => {
      return { yName: '受理局', xName: '申请年', ...data }
    },
  },
  {
    title: '技术构成分析',
    type: 'TchConstitute',
    key: 'PANORAMIC_TEC_ANALYSIS',
    chartTypes: ['punch', 'xBar', 'table'],
    dec: '分析竞争对手在不同领域投入的情况，帮助了解各企业的技术核心竞争力和研发重点的差异性，进一步帮助判断各企业之间的技术竞争程度。',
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
    title: '技术范围分析',
    type: 'TchRange',
    key: 'COMPETITION_PATENT_TEC_RANGE',
    chartTypes: ['punch', 'table'],
    dec: '对比多个竞争对手专利的权利要求数量和IPC数量，帮助判断各竞争对手涉足的技术范围领域。',
    component: chartComponents.PunchDataset,
    formatter: (data: any) => {
      const { barData, legendData } = data

      const punchChartData = {
        yName: '权利要求数量',
        xName: 'IPC数量(个)',
        data: [],
        legendData: [],
      }

      punchChartData.data = legendData?.map((item: any, index: number) => {
        return {
          name: item,
          data: [barData[index]],
        }
      })
      punchChartData.legendData = legendData

      return { ...punchChartData }
    },
  },
  {
    title: '技术分支区域分布',
    type: 'TchBranchRegion',
    key: 'COMPETITION_TEC_AREA',
    chartTypes: ['3dPunch', 'table'],
    dec: '对比分析多个竞争对手的各技术分支在主要国家/地区的分布情况，通过了解各企业在不同技术分支的地域布局的异同点，帮助判断潜在的空白市场机会。',
    component: chartComponents.Scatter3DChart,
    formatter: (data: any) => {
      return { yName: '受理局', xName: 'IPC分类号', ...data }
    },
  },
  {
    title: '被引用最多的专利',
    type: 'MostPatentCited',
    key: 'COMPETITION_MOST_CITED_PATENT',
    chartTypes: ['yBar', 'table'],
    dec: '识别哪些专利已广泛应用并且有很多人借鉴的技术，以及这些技术当前被哪个企业所拥有。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '',
        xName: '专利数量',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const dataResult = data.data || []
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      const barData = dataResult.map((item: any) => {
        const i = data.competerList.findIndex((ite: any) => ite === item.name)
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
  {
    title: '规模最大的专利家族',
    type: 'LargestPatentFamily',
    key: 'COMPETITION_LARGEST_PATENT_FAMILY',
    chartTypes: ['yBar', 'table'],
    dec: '专利的家族越大，表示这些专利技术被企业在全球布局的越广泛。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '专利家族规模',
        xName: '专利家族规模',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const { dataResult, competerList } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      const barData = dataResult.map((item: any) => {
        const i = competerList?.findIndex((ite: any) => ite === item.name) || 0
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
  {
    title: '权利要求的数量',
    type: 'PatentRequirements',
    key: 'COMPETITION_NUMBER_OF_CLAIMS',
    chartTypes: ['yBar', 'table'],
    dec: '企业权利要求数量越多，其涉及的技术保护范围更广。通常来说，比较基础的专利以及独创程度高的专利其保护范围较大。该图表可以帮助识别各企业的哪些专利保护范围较广。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '权利要求数量',
        xName: '权利要求数量',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const { dataResult, competerList } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      const barData = dataResult.map((item: any) => {
        const i = competerList?.findIndex((ite: any) => ite === item.name) || 0
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
  {
    title: '专利家族国家/地区数量',
    type: 'PatentsFamilyCountry',
    key: 'PANORAMIC_PATENT_AREA_NUM',
    chartTypes: ['yBar', 'table'],
    dec: '专利家族国家/地区数量越多，代表专利的地域性保护更广泛，可以为发明人提供更全面的全球保护。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '专利家族国家/地区数量',
        xName: '专利家族国家/地区数量',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const { dataResult, competerList } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      const barData = dataResult.map((item: any) => {
        const i = competerList?.findIndex((ite: any) => ite === item.name) || 0
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
  {
    title: '独立权利要求字数',
    type: 'IndependentClaims',
    key: 'PANORAMIC_INDEPENDENCE_CLAIMS',
    chartTypes: ['yBar', 'table'],
    dec: '统计独立权利要求字数，识别专利的技术特征度，帮助评估专利的稳定性。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '独立权利要求字数',
        xName: '独立权利要求字数',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const { dataResult, competerList } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      const barData = dataResult.map((item: any) => {
        const i = competerList?.findIndex((ite: any) => ite === item.name) || 0
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
  {
    title: '高价值专利占比',
    type: 'PatentHighValue',
    key: 'COMPETITION_PATENT_HIGH_VALUE_PRO',
    chartTypes: ['mPie', 'table'],
    dec: '统计高价值专利占比，帮助评估竞争对手的专利实力。',
    component: chartComponents.LiquidFill,
    formatter: (data: any) => {
      const chartData = {
        data: [] as any[],
      }
      chartData.data = data.data.map((item: any) => {
        return {
          name: item.name,
          value: Number(item.value) || 0,
        }
      })

      return { ...chartData }
    },
  },
  {
    title: '专利价值分布',
    type: 'PatentValueDistribution',
    key: 'COMPETITION_PATENT_VALUE_DISTRIBUTION',
    chartTypes: ['mBar', 'table'],
    dec: '通过统计不同级别专利价值的专利数量分布情况，分析竞争对手间的专利强弱。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const barChartData = {
        xName: '价值评级',
        stack: '',
        yName: '专利数量',
        xData: [] as any,
        barData: [] as any,
        legendData: [],
      }
      const { xData, barData, legendData } = data
      barChartData.xData = xData || []
      barChartData.legendData = legendData || []
      barChartData.barData = barData.map((item: any, index: number) => {
        return {
          name: legendData[index],
          data: item,
        }
      })

      return { ...barChartData }
    },
  },
  {
    title: '专利价值比对',
    type: 'PatentValueComparison',
    key: 'COMPETITION_PATENT_VALUE_COMPARE',
    chartTypes: ['radar', 'table'],
    dec: '通过对比各竞争对手的专利的市场价值、技术价值、法律价值。可以帮助比对竞争对手的专利价值优势体现在哪方面。',
    component: chartComponents.RadarChart,
    formatter: (data: any) => {
      const chartData = {
        data: [],
        indicator: [],
        legend: [],
      }
      const { indicator, legendData } = data
      chartData.data = data.data || []
      chartData.indicator = indicator || []
      chartData.legend = legendData || []

      return { ...chartData }
    },
  },
  {
    title: '价值最高的专利',
    type: 'PatentMostValue',
    key: 'COMPETITION_PATENT_VALUE_HIGH',
    chartTypes: ['yBar', 'table'],
    dec: '从整体专利价值、专利法律价值、专利技术价值、专利市场价值不同角度识别专利价值最高的专利。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const colors = [...configColorsList[0].colors, ...colorList]
      const chartData = {
        name: '专利价值',
        xName: '专利价值',
        yAxisData: [],
        legendData: [],
        data: [] as any[],
        otherData: [],
        isCompare: true,
      }
      const { competerList } = data
      chartData.yAxisData = data.data.map((item: any) => item.openNo)
      chartData.otherData = data.data
      const barData = data.data.map((item: any) => {
        const i = competerList.findIndex((ite: any) => ite === item.name)
        return {
          value: Number(item.count),
          itemStyle: {
            color: colors[i],
          },
          name: item.name,
        }
      })
      chartData.data = barData.length
        ? [
            {
              name: '',
              data: barData,
            },
          ]
        : []

      return { ...chartData }
    },
  },
])
