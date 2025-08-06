import { fetchEventGpt } from '@/hooks/useGpt'
import { useAgentStore } from '@/stores/agent/index'
import { useCommonStore } from '@/stores/common'
import { createReportForAgent, formatAnswerList } from './useEditReport'

export const useAgentQa = (
  qaContentRef: any,
  apiKeyIndex: number,
  chartsConfig: any,
  agentName: string
) => {
  const commonStore = useCommonStore()
  const agentStore = useAgentStore()

  // 控制右侧显示隐藏
  const isShow = ref(false)
  // 搜索专利流程
  const reasoningData = ref<any[]>([])
  // 灵感探索
  const inspirationData = ref<any[]>([])

  // 数据格式化函数
  const getFormatter = (type: string) => {
    const config = chartsConfig.value.find((item: any) => item.type === type)
    return config
  }

  // 发送数据
  const handleSendData = async ({ q, inputs }: { q: string; inputs?: any }) => {
    commonStore.stopAi = false
    fetchEventGpt({
      url: import.meta.env.VITE_AGENT_BASE_URL + '/chat-messages',
      // url: '/agent-api/chat-messages',
      data: {
        inputs: inputs || {},
        query: q,
        response_mode: 'streaming',
        conversation_id: agentStore.curSessionId,
        user: agentStore.agentUser,
        files: [],
      },
      callData: (res: any) => {
        handleReceivedData(res)
      },
      headers: {
        Authorization: `Bearer ${
          agentStore.apiKeys[agentStore.atSelectData[apiKeyIndex].code]?.key || ''
        }`,
      },
      mode: 'cors',
    })
  }
  // 接收数据
  const qListLast = computed(() => {
    return qaContentRef.value.state.qList[qaContentRef.value.state.qList.length - 1]
  })
  const handleReceivedData = async (message: any) => {
    try {
      const { event, answer, conversation_id, data } = message || {}

      // 记录会话ID
      agentStore.curSessionId = conversation_id

      if (event === 'workflow_started') {
        console.log('工作流开始')
        inspirationData.value = [] // 右侧灵感探索，清除上次的历史记录
        reasoningData.value = [] // 右侧推理过程，清除历史推理

        qaContentRef.value.state.chatStatus = 'loading'
      }

      if (event === 'workflow_finished') {
        console.log('文本信息结束', '工作流结束')
        qaContentRef.value.state.chatStatus = 'finish'

        if (qListLast.value.isReport) {
          const res = (await createReportForAgent({
            ...formatAnswerList(qListLast.value.answerList, agentName),
          })) as any
          console.log('生成报告', res)
          if (res.success) {
            const { reportId, fileId, editUrl } = res.data
            qListLast.value.editUrl = editUrl || ''
            qListLast.value.reportId = reportId || ''
            qListLast.value.fileId = fileId || ''
            qaContentRef.value.saveHistoryRecode()
          }
        } else {
          qaContentRef.value.saveHistoryRecode()
        }
      }

      // 判断是否是报告，从而显示下载及编辑报告按钮
      if (event === 'node_finished' && data.title === 'type:report') {
        qListLast.value.isReport = true
      }

      // 输出的文本
      if (event === 'message') {
        const realAns = answer // .replace("['", '').replace("']", '')
        if (
          qListLast.value.answerList.length === 0 ||
          qListLast.value.answerList[qListLast.value.answerList.length - 1].type !== 'text'
        ) {
          qListLast.value.answerList.push({
            type: 'text',
            content: '',
          })
        }
        qListLast.value.answerList[qListLast.value.answerList.length - 1].content += realAns
        qaContentRef.value.state.chatStatus = 'begin'

        nextTick(() => {
          qaContentRef.value.scrollToBottom()
        })
      }

      // 大纲标题
      if (event === 'node_started' && data.title === 'type:title') {
        console.log('大纲标题输出开始-' + data.title, data)
      }
      if (event === 'node_finished' && data.title === 'type:title') {
        console.log('大纲标题输出结束-' + data.title, data.outputs?.msg?.name, data)
        /* if (
        qListLast.value.answerList.length === 0 ||
        qListLast.value.answerList[qListLast.value.answerList.length - 1].type !== 'text'
      ) { */
        qListLast.value.answerList.push({
          type: 'title',
          content: '',
          data: data.outputs?.msg,
        })
        // }
        qListLast.value.answerList[qListLast.value.answerList.length - 1].content +=
          generateHashes(data.outputs?.msg.level + 1) + ' ' + data.outputs?.msg?.name
        qaContentRef.value.state.chatStatus = 'begin'

        nextTick(() => {
          qaContentRef.value.scrollToBottom()
        })
      }

      // 图表输出
      if (event === 'node_started' && data.title === 'type:chart') {
        console.log('图表输出开始-' + data.title)
        qaContentRef.value.state.chatStatus = 'begin'
      }
      if (event === 'node_finished' && data.title === 'type:chart') {
        console.log('图表输出结束-' + data.title)
        // 拿到图表数据渲染图表
        console.log('data.outputs', data, data.outputs)
        let chartData = data?.outputs?.result?.data
          ? JSON.parse(data?.outputs?.result?.data)?.data
          : null
        console.log('图表数据-type:chart' + data?.outputs?.result?.type, chartData)
        if (getFormatter(data?.outputs?.result?.type)?.formatter) {
          chartData = getFormatter(data?.outputs?.result?.type)?.formatter?.(chartData) ?? chartData
        }
        console.log('图表格式化后传递给图表数据-' + data?.outputs?.result?.type, chartData)
        qListLast.value.answerList.push({
          type: 'chart',
          component: data?.outputs?.result?.type,
          componentProps: {
            data: chartData,
          },
        })

        nextTick(() => {
          qaContentRef.value.scrollToBottom()
        })
      }

      // 右侧流程文案
      if (event === 'node_started' && data.title === 'type:msg') {
        console.log('流程文案输出开始')
        isShow.value = true
      }
      if (event === 'node_finished' && data.title === 'type:msg') {
        console.log('流程文案输出结束')
        reasoningData.value.push({
          listData: data.outputs.msg,
        })
      }

      // 联网搜索开始
      if (event === 'node_started' && data.title === 'type:msg-datalist') {
        console.log('联网搜索开始')
        isShow.value = true
        /* reasoningData.value.push({
          listData: `正在搜索网页...`,
        }) */
      }
      // 联网搜索结果输出
      if (event === 'node_finished' && data.title === 'type:msg-datalist') {
        console.log('联网搜索结果输出', data.outputs.json)
        const results = data.outputs.result.list || []
        const type = data.outputs.result.type || '' // 网页:webpage，文献:literature，专利:patent
        /* reasoningData.value[0] = {
          listData: `搜索到${results.length}条结果`,
        } */
        let text = ''
        let unit = ''
        if (type === 'webpage') {
          text = '网页'
          unit = '个'
        } else if (type === 'literature') {
          text = '文献'
          unit = '篇'
        } else if (type === 'patent') {
          text = '专利'
          unit = '件'
        }
        reasoningData.value.push({ listData: `搜索到${results.length}${unit}${text}` })
        reasoningData.value.push({
          listData: '',
          type: type,
          webpageList: results,
        })
        reasoningData.value.push({ listData: `正在阅读${text}` })
      }

      // 灵感探索
      if (event === 'node_started' && data.title === 'type:inspiration') {
        console.log('灵感探索输出开始', data.outputs)
      }
      if (event === 'node_finished' && data.title === 'type:inspiration') {
        console.log('灵感探索输出结束', data.outputs)
        if (data.outputs.result) {
          inspirationData.value = data.outputs.result.split(',')
        }
      }

      // console.log(qaContentRef.value.state.qList)
    } catch (error) {
      console.log(error)
      if (qaContentRef.value) qaContentRef.value.state.chatStatus = 'finish'
    }
  }

  const generateHashes = (n: number) => {
    if (n < 1) return ''
    if (n > 6) n = 6
    return '#'.repeat(n)
  }

  const getHistory = (data: any[]) => {
    qaContentRef.value.showHistory(data)
    qaContentRef.value.state.chatStatus = 'finish'
  }

  return {
    handleSendData,
    handleReceivedData,
    getHistory,
    isShow,
    reasoningData,
    inspirationData,
  }
}
