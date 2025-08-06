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
  LineStack,
  HorizontalBar,
  HeatmapCartesian,
  WordcloudEchart,
  PatentGeneral,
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
  | 'pie'
  | 'sLBar'
  | 'world'
  | 'treeMap'
  | 'heatMap'
  | 'graph'
  | 'cloud'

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
  LineStack: markRaw(LineStack),
  HorizontalBar: markRaw(HorizontalBar),
  HeatmapCartesian: markRaw(HeatmapCartesian),
  WordcloudEchart: markRaw(WordcloudEchart),
  PatentGeneral: markRaw(PatentGeneral),
}

export const chartsConfig: Ref<ChartConfig[]> = ref<ChartConfig[]>([
  {
    title: '总申请量',
    type: 'CompanyPatentApplyNumber',
    key: 'COMPANY_PATENT_APPLYNUMBER',
    chartTypes: ['table'],
    dec: '分析该公司总体专利布局的数量情况。PCT申请量在一定程度上反应企业在专利全球化布局的策略，通常数量越多，企业越注重全球化布局。多边专利申请则代表着企业较为重要的专利，企业拥有重要专利的数量一定程度上可以反应其技术实力。',
    component: chartComponents.PatentGeneral,
  },
  {
    title: '专利趋势',
    type: 'patentDevelopTrend',
    key: 'PANORAMIC_PATENT_DEVELOP_TREND',
    chartTypes: ['sLBar'],
    dec: '分析该技术领域的申请趋势。其中专利授权率表明申请的有效率以及最终获得授权的提交申请成功率。蓝色代表申请总量，绿色表示当前时间段申请专利的被授权量。</br> 示例：如果 2012 年专利申请在 2014年获得授权，授予的专利将在 2012 年专利申请中以绿色显示。',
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
    title: '简单法律状态',
    type: 'PatentLegalStatusNumber',
    key: 'PANORAMIC_PATENT_LEGAL_STATUS',
    chartTypes: ['pie'],
    dec: '该图表通过专利有效/失效/审中等状态的占比分析，帮助衡量该技术领域的专利活跃程度。通常情况下，审中状态的专利占比越大，反映该企业近期创新活力越高。其中，未确认状态为无数据的情况',
    component: chartComponents.PieChart,
    formatter: (data: any) => {
      return data.data || []
    },
  },
  {
    title: '专利类型',
    type: 'patentTypeNumber',
    key: 'PANORAMIC_PATENT_TYPE_RATIO',
    chartTypes: ['pie'],
    dec: '专利类型的分布反映该技术领域的申请人专注于保护创新的功能还是外观。其中，通常情况下，发明专利相对于实用新型的占比，反映该领域的创新程度高低',
    component: chartComponents.PieChart,
    formatter: (data: any) => {
      return data.data || []
    },
  },
  {
    title: '地域排名分析',
    type: 'CompanySljPatentNumber',
    key: 'COMPANY_AREA_RANK',
    chartTypes: ['world'],
    dec: '分析企业主要布局在哪些国家/地区，每个国家/地区专利申请量的多少在一定程度上反映了该企业产品主要目标市场在哪里。',
    component: chartComponents.WorldChart,
    formatter: (data: any) => {
      return {
        data: data.data || [],
      }
    },
  },
  {
    title: '地域分布趋势分析',
    type: 'MarketCountryPatentTrend',
    key: 'COMPANY_AREA_TREND',
    chartTypes: ['sLine'],
    dec: '分析企业在主要目标市场的申请趋势，可以帮助了解企业在不同时间段主要关注的目标市场变化情况。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = {
        isArea: false,
        xData: [] as any,
        data: [],
      }
      data.map((item: any, index: number) => {
        if (index !== 0) chartData.xData.push(item[0])
      })
      chartData.data = data[1]?.slice(1).map((_: any, index: number) => ({
        name: data[0][index + 1],
        data: data?.slice(1).map((row: any) => row[index + 1]),
      }))

      return { ...chartData }
    },
  },
  {
    title: '技术构成分析',
    type: 'tecAnalysis',
    key: 'PANORAMIC_TEC_ANALYSIS',
    chartTypes: ['treeMap'],
    dec: '分析企业的技术分布情况，帮助了解该企业主要投入在哪些技术领域，同时可以帮助评估以及其投入技术领域的广泛性如何。',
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
    title: '技术分支申请趋势',
    type: 'mainTecAnalysis',
    key: 'COMPANY_TEC_APPLY_TREND',
    chartTypes: ['sLine'],
    dec: '分析企业主要技术分支的申请趋势，帮助了解其研发重心转移情况。例如他们是逐渐进入新的技术领域还是继续钻研巩固已有技术领域。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = {
        xData: [] as any,
        data: [] as any,
        patentClaDesc: {},
      }
      const { xAxis, yAxis, patentClaDesc } = data
      const { barData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'patentClassify' },
        { yName: '分类号', xName: '申请年', colTit: '分类号', patentClaDesc }
      )
      chartData.patentClaDesc = patentClaDesc
      chartData.xData = xAxis
      chartData.data = barData

      return { ...chartData }
    },
  },
  {
    title: '新兴技术',
    type: 'newTec',
    key: 'COMPANY_NEW_TET',
    chartTypes: ['sLine'],
    dec: '新兴技术图表显示了最近 5 年企业开始投入研发的新技术领域。对比技术构成分析图表，可以帮助了解该企业在核心技术领域之外的新的关注点。',
    component: chartComponents.LineStack,
    formatter: (data: any) => {
      const chartData = {
        xData: [] as any,
        data: [] as any,
        patentClaDesc: {},
      }
      const { xAxis, yAxis, patentClaDesc } = data
      const { barData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'patentClassify' },
        { yName: '分类号', xName: '申请年', colTit: '分类号', patentClaDesc }
      )
      chartData.patentClaDesc = patentClaDesc
      chartData.xData = xAxis
      chartData.data = barData

      return { ...chartData }
    },
  },
  {
    title: '重要技术分支地域分布',
    type: 'mainTecCountry',
    key: 'COMPANY_MAIN_TEC_AREA',
    chartTypes: ['punch', 'mBar', 'table'],
    dec: '分析各技术分支在主要国家/地区的分布情况。可以帮助您了解这项技术可以在哪些市场被商业化。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '受理局',
        xData: [] as any,
        yData: [] as any,
        data: [] as any,
        patentClaDesc: {},
      }
      const { xAxis, yAxis, patentClaDesc } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'patentClassify', yKey: 'countryName' },
        { yName: '受理局', xName: '分类号', colTit: '分类号', patentClaDesc, isReverse: true }
      )
      Object.assign(punchChartData, punchData)
      punchChartData.patentClaDesc = patentClaDesc || {}
      return { ...punchChartData }
    },
  },
  {
    title: '重要技术分支专利价值分布',
    type: 'mainTecPatentAvgValue',
    key: 'PANORAMIC_TEC_PATENT_VALUE',
    chartTypes: ['xBar'],
    dec: '分析各技术分支内专利平均价值，帮助了解不同技术分支的专利发展情况。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const chartData = {
        xName: '分类号',
        yName: '平均价值',
        xData: [],
        barData: [] as any,
        patentClaDesc: {},
      }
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
      return { ...chartData }
    },
  },
  {
    title: '被引用最多的专利',
    type: 'MostPatentCited',
    key: 'COMPANY_MOST_CITED_PATENT',
    chartTypes: ['yBar'],
    dec: '识别该企业哪些专利已广泛应用并且有很多人借鉴这些技术，这些专利一定程度上代表着该企业的核心创新技术',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '被引用次数',
        xName: '被引用次数',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      chartData.otherData = data.data
      chartData.yAxisData = data.data.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '被引用次数',
          data: data.data?.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '规模最大的专利家族',
    type: 'LargestPatentFamily',
    key: 'COMPANY_LARGEST_PATENT_FAMILY',
    chartTypes: ['yBar'],
    dec: '识别该企业规模最大的专利家族，表示这些专利技术被企业在全球广泛布局。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利家族规模',
        xName: '专利家族规模',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      const { dataResult } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult?.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '专利家族规模',
          data: dataResult?.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },

  {
    title: '权利要求的数量',
    type: 'numberOfClaims',
    key: 'PANORAMIC_NUMBER_OF_CLAIMS',
    chartTypes: ['yBar'],
    dec: '识别出该企业权利要求数量最多的专利，其涉及的技术保护范围更广。通常来说，比较基础的专利以及独创程度高的专利其保护范围较大。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '权利要求的数量',
        xName: '权利要求的数量',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      const { dataResult } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '权利要求的数量',
          data: dataResult?.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '专利家族国家/地区数量',
    type: 'patentAreaNum',
    key: 'PANORAMIC_PATENT_AREA_NUM',
    chartTypes: ['yBar'],
    dec: '专利家族国家/地区数量越多，代表专利的地域性保护更广泛，可以为发明人提供更全面的全球保护。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利家族国家/地区数量',
        xName: '专利家族国家/地区数量',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      const { dataResult } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '专利家族国家/地区数量',
          data: dataResult?.map((item: any) => Number(item.count)),
        },
      ]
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
      const chartData = {
        name: '独立权利要求字数',
        xName: '独立权利要求字数',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      const { dataResult } = data
      chartData.otherData = dataResult
      chartData.yAxisData = dataResult.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '独立权利要求字数',
          data: dataResult?.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '高价值专利占比',
    type: 'highValuePatPro',
    key: 'COMPANY_PATENT_HIGH_VALUE_PRO',
    chartTypes: ['sLBar'],
    dec: '统计历年高价值专利占比，帮助评估该技术领域的专利价值情况。',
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
    title: '专利价值分布',
    type: 'PatentValueDistribution',
    key: 'COMPANY_PATENT_VALUE_DISTRIBUTION',
    chartTypes: ['xBar'],
    dec: '通过统计不同级别专利价值的分布情况，评估该技术领域内专利强弱。',
    component: chartComponents.SimpleBar,
    formatter: (data: any) => {
      const chartData = {
        xName: '价值区间',
        yName: '专利数量',
        xData: [],
        barData: [] as any,
      }
      chartData.xData = data.data?.map((item: any) => item.name) || []
      const hData = data.data.map((item: any) => item.value)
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
      return { ...chartData }
    },
  },
  {
    title: '价值最高的专利',
    type: 'mostValuePatent',
    key: 'COMPANY_PATENT_VALUE_HIGH',
    chartTypes: ['yBar'],
    dec: '从整体专利价值、专利法律价值、专利技术价值、专利市场价值不同角度识别专利价值最高的专利。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利价值',
        xName: '专利价值',
        yAxisData: [],
        data: [] as any[],
        otherData: [],
      }
      chartData.otherData = data.data
      chartData.yAxisData = data.data.map((item: any) => item.openNo)
      chartData.data = [
        {
          name: '专利价值',
          data: data.data?.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '发明人排名分析',
    type: 'inventorRanking',
    key: 'PANORAMIC_INVENTOR_PATENT_RANK',
    chartTypes: ['yBar'],
    dec: '分析该企业的主要发明人，有助于了解该企业的技术骨干。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利数量',
        xName: '专利数量',
        yAxisData: [],
        data: [] as any[],
      }
      const { dataResult } = data
      chartData.yAxisData = dataResult.map((item: any) => item.name)
      chartData.data = [
        {
          name: '专利数量',
          data: dataResult.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '发明人活跃时间',
    type: 'inventorApplyTrend',
    key: 'COMPANY_INVENTOR_ACTIVE_TIME',
    chartTypes: ['heatMap'],
    dec: '识别企业最近几年活跃的发明人，帮助了解企业现有人才，另一方面也可以帮助分析发明人的发明节奏',
    component: chartComponents.HeatmapCartesian,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '发明人',
        xName: '申请年',
        xData: [] as any,
        yData: [] as any,
        data: [] as any,
      }
      const { xAxis, yAxis } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'name' },
        { yName: '发明人', xName: '申请年', colTit: '发明人' }
      )
      punchChartData.xData = punchData.xData || []
      punchChartData.yData = punchData.yData || []
      punchChartData.data = punchData?.data[0].data || []
      return { ...punchChartData }
    },
  },
  {
    title: '发明人研发方向',
    type: 'inventorStudyDirect',
    key: 'COMPANY_INVENTOR_STUDY_DIRECT',
    chartTypes: ['punch'],
    dec: '通过识别该企业核心技术的发明人，帮助企业在做人才引进时，更有针对性。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '发明人',
        xName: '分类号',
        xData: [] as any,
        yData: [] as any,
        data: [],
        patentClaDesc: {},
      }
      const { xAxis, yAxis, patentClaDesc } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'patentClassify', yKey: 'name' },
        { yName: '发明人', xName: '分类号', colTit: '发明人', patentClaDesc }
      )
      Object.assign(punchChartData, punchData)
      punchChartData.patentClaDesc = patentClaDesc || {}
      return { ...punchChartData }
    },
  },
  {
    title: '发明人团队分析',
    type: 'inventorTeamAnalysis',
    key: 'COMPANY_APPLIER_TEAM',
    chartTypes: ['graph'],
    dec: '帮助了解该企业的发明人团队的组成，帮助识别核心发明团队，提高企业在做人才引进时识别人才的效率。',
    component: chartComponents.GraphEChart,
    formatter: (data: any) => {
      const graphData = {
        nodes: [] as any[],
        links: [] as any[],
      }
      const { nodes, links, centerNodes } = data
      centerNodes.value = centerNodes || []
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
      return { ...graphData }
    },
  },
  {
    title: '共同申请人',
    type: 'applierPartner',
    key: 'COMPANY_CO_APPLICANTS',
    chartTypes: ['yBar'],
    dec: '合作研发分析主要是分析竞争对手的合作关系，了解他的合作伙伴的情况。另外，通过合作伙伴的种类，可以明白公司当前重视应用还是重视基础研究。一般和下游合作，比较重视应用；和高校、科研院所合作，比较注重基础研究和关键技术的攻关。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利数量',
        xName: '专利数量',
        yAxisData: [],
        data: [] as any[],
      }
      const { dataResult } = data
      chartData.yAxisData = dataResult.map((item: any) => item.name)
      chartData.data = [
        {
          name: '专利数量',
          data: dataResult.map((item: any) => Number(item.count)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '共同研发技术方向分析',
    type: 'studyPartnerTec',
    key: 'COMPANY_CO_STUDY_PARTNER_TEC',
    chartTypes: ['punch'],
    dec: '可以了解企业主要是在哪些方向上进行了合作开发，而合作开发的方向往往是申请人的一个重要发展方向，借此可以预判企业动向。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '申请人',
        xName: '分类号',
        xData: [] as any,
        yData: [] as any,
        data: [],
        patentClaDesc: {},
      }
      const { xAxis, yAxis, patentClaDesc } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'patentClassify', yKey: 'name' },
        { yName: '申请人', xName: '分类号', colTit: '申请人' }
      )
      Object.assign(punchChartData, punchData)
      punchChartData.patentClaDesc = patentClaDesc || {}
      return { ...punchChartData }
    },
  },
  {
    title: '共同申请时间线',
    type: 'applierPartnerTimeLine',
    key: 'COMPANY_CO_APPLIER_PARTNER_TIMELINE',
    chartTypes: ['punch'],
    dec: '通过合作申请的时间变化情况，了解随着时间的变化，该企业与各合作研发对象的合作频次。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '申请人',
        xName: '分类号',
        xData: [] as any,
        yData: [] as any,
        data: [],
        patentClaDesc: {},
      }
      const { xAxis, yAxis } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'year', yKey: 'name' },
        { yName: '申请人', xName: '申请年', colTit: '申请人' }
      )
      Object.assign(punchChartData, punchData)
      return { ...punchChartData }
    },
  },
  {
    title: '共同申请专利地域分布',
    type: 'applierCountryTrend',
    key: 'COMPANY_JOIN_APPLY_AREA',
    chartTypes: ['punch'],
    dec: '可以了解该企业合作研发的专利，主要在哪些市场布局。',
    component: chartComponents.PunchCardChart,
    formatter: (data: any) => {
      const punchChartData = {
        yName: '共同申请人',
        xName: '受理局',
        xData: [] as any,
        yData: [] as any,
        data: [],
      }
      const { xAxis, yAxis } = data
      const { punchData } = formattedPunchData(
        xAxis,
        yAxis,
        { xKey: 'countryName', yKey: 'name' },
        { yName: '共同申请人', xName: '受理局', colTit: '共同申请人' }
      )
      Object.assign(punchChartData, punchData)
      return { ...punchChartData }
    },
  },
  {
    title: '专利转入',
    type: 'CompanyPatentRightRollIn',
    key: 'COMPANY_PATENT_RIGHT_ROLLIN',
    chartTypes: ['yBar'],
    dec: '分析该公司专利购买历史，了解该公司向哪些专利权人购买了专利情况，以及购买了哪些专利。</br>当前图表按每组申请显示一个公开文本的去重规则进行统计，并选择授权文本计算。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利数量',
        xName: '专利数量',
        yAxisData: [],
        data: [] as any[],
      }
      chartData.yAxisData = data.map((item: any) => item.name)
      chartData.data = [
        {
          name: '专利数量',
          data: data.map((item: any) => Number(item.value)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '专利转出',
    type: 'CompanyPatentRightRollOut',
    key: 'COMPANY_PATENT_RIGHT_ROLLOUT',
    chartTypes: ['yBar'],
    dec: '分析该公司的专利转让给了谁，以及转让的专利有哪些。通过分析公司转让的专利，一定程度上也可以帮助了解该公司将放弃在哪些技术领域的研发资源投入。</br>当前图表按每组申请显示一个公开文本的去重规则进行统计，并选择授权文本计算。',
    component: chartComponents.HorizontalBar,
    formatter: (data: any) => {
      const chartData = {
        name: '专利数量',
        xName: '专利数量',
        yAxisData: [],
        data: [] as any[],
      }
      chartData.yAxisData = data.map((item: any) => item.name)
      chartData.data = [
        {
          name: '专利数量',
          data: data.map((item: any) => Number(item.value)),
        },
      ]
      return { ...chartData }
    },
  },
  {
    title: '主题词云',
    type: 'patentWordCloud',
    key: 'PATENT_WORD_CLOUD',
    chartTypes: ['cloud'],
    dec: '通过主题词云可以了解该公司最热门的技术主题词，帮助您分析该公司最新重点研发的主题。',
    component: chartComponents.WordcloudEchart,
    formatter: (data: any) => {
      return {
        seriesData: data?.data || [],
        color: configColorsList[0].colors,
        options: {
          gridSize: 25,
        },
      }
    },
  },
])
