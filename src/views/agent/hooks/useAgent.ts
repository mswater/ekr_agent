/*
 * @Description:
 * @Author: Wu Fengmin
 * @Date: 2025-06-19 09:14:33
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 15:11:05
 */
import ReportApi from '@/api/report/ReportApi'
import { fetchEventGpt } from '@/hooks/useGpt'
import { useAgentStore } from '@/stores/agent/index'

export const useAgent = (qaContentRef: any) => {
  const qListLast = computed(() => {
    return qaContentRef.value.state.qList[qaContentRef.value.state.qList.length - 1]
  })

  // 发送数据
  const handleSendData = async ({ q }: { q: string }) => {
    const agentStore = useAgentStore()
    fetchEventGpt({
      url: import.meta.env.VITE_AGENT_BASE_URL + '/agent/chat/stream',
      data: {
        conversationId: agentStore.curSessionId,
        message: q,
      },
      callData: (res: any) => {
        qaContentRef.value.state.chatStatus = 'begin'
        handleReceivedData(res)
      },
    })
  }

  const handleReceivedData = async (message: any) => {
    try {
      const { event, text, type } = message || {}

      // 回答结束
      if (event === 'all_done') {
        qaContentRef.value.state.chatStatus = 'finish'
      }

      // 输出的文本
      if (event === 'cmpl') {
        const realAns = text.replace("['", '').replace("']", '')

        console.log('realAns', realAns)

        qListLast.value.answerText += realAns
        qaContentRef.value.chatStatus = 'speech'
      }

      // 输出url
      // type === panorama 代表是全景报告
      if (event === 'open_url') {
        if ('panorama' == type) {
          qListLast.value.answerType = 'component'
          qListLast.value.answer = 'PreviewReport'
          qListLast.value.componentProps = {
            isIframe: true,
            id: text,
          }
        } else if (type === 'PatentPanorama') {
          // 专利全景，先调用创建报告接口，获取报告url
          console.log('专利全景', JSON.parse(text))
          addReport(JSON.parse(text))
        }
      }

      console.log(qaContentRef.value.state.qList)

      nextTick(() => {
        // scrollToBottom()
      })
    } catch (error) {
      console.log(error)
      qaContentRef.value.state.chatStatus = 'finish'
    }
  }

  const addReport = async (data: any) => {
    const params = {
      ...data,
    }
    const [error, res] = await ReportApi.addReport(params)

    if (error) return
    if (res.code === 200) {
      console.log(res)
      // 处理数据
      const url = import.meta.env.VITE_PATENT_RESULT_URL + `/report/export?id=${res.data}&iframe=1`
      qListLast.value.url = url
    }
  }

  return {
    handleSendData,
    handleReceivedData,
  }
}
