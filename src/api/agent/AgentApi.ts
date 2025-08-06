/*
 * @Author: LYM
 * @Date: 2025-04-02 14:04:48
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-22 14:37:44
 * @Description: AgentApi
 */

import BaseAPI from '@/utils/http/BaseAPI'
import type {
  IAddMessageParams,
  IEditAllReportParams,
  IGetListReportParams,
  ISearchMessageListParams,
} from './types'

const agentBaseURL = import.meta.env.VITE_AGENT_BASE_URL
const baseURL = import.meta.env.VITE_BASE_URL
const okmsBaseURL = import.meta.env.VITE_OKMS_BASE_URL
const kcBaseURL = import.meta.env.VITE_KC_BASE_URL

//       if (flag) {
class AgentApi extends BaseAPI {
  headers = {
    'Content-Type': this.ContentTypeEnum.JSON,
  }
  // 下载交底书
  downloadDisclosure(data: any) {
    return this.post({
      url: '/patentApply/downloadTempConfession',
      data,
      baseURL: baseURL,
      headers: this.headers,
    })
  }

  // 停止响应
  stopChatMessage(data: { taskId: string; user: string; apiKey: string }) {
    return this.post({
      url: `/chat-messages/${data.taskId}/stop`,
      data,
      baseURL: agentBaseURL,
      headers: { ...this.headers, Authorization: `Bearer ${data.apiKey}` },
    })
  }

  // 获取会话列表
  getConversations(params: { user: string; lastId?: string; apiKey: string }) {
    return this.get({
      url: '/conversations',
      params: {
        user: params.user,
        last_id: params.lastId,
      },
      baseURL: agentBaseURL,
      headers: { ...this.headers, Authorization: `Bearer ${params.apiKey}` },
    })
  }

  // 获取会话历史消息
  getConversationMessages(params: { user: string; conversationId: string; apiKey: string }) {
    return this.get({
      url: `/messages`,
      params: {
        conversation_id: params.conversationId,
        user: params.user,
      },
      baseURL: agentBaseURL,
      headers: { ...this.headers, Authorization: `Bearer ${params.apiKey}` },
    })
  }

  // 删除会话
  deleteConversation(params: { user: string; conversationId: string; apiKey: string }) {
    return this.delete({
      url: `/conversations/${params.conversationId}`,
      data: {
        user: params.user,
      },
      baseURL: agentBaseURL,
      headers: { ...this.headers, Authorization: `Bearer ${params.apiKey}` },
    })
  }

  // 会话重命名
  renameConversation(params: {
    user: string
    conversationId: string
    name: string
    apiKey: string
  }) {
    return this.post({
      url: `/conversations/${params.conversationId}/name`,
      data: {
        name: params.name,
        auto_generate: false, // 是否自动生成标题
        user: params.user,
      },
      baseURL: agentBaseURL,
      headers: { ...this.headers, Authorization: `Bearer ${params.apiKey}` },
    })
  }

  // 置顶消息列表
  getTopMessageList(params: { agentType: string }) {
    return this.get({
      url: `/agent/getTopMessageList/${params.agentType}`,
      params,
      baseURL: okmsBaseURL,
    })
  }

  // 新增置顶消息
  addTopMessage(data: IAddMessageParams) {
    return this.post({
      url: '/agent/addTopMessage',
      data,
      headers: this.headers,
      baseURL: okmsBaseURL,
    })
  }
  // 删除置顶消息
  delTopMessage(params: { id: string }) {
    return this.post({
      url: `/agent/delTopMessage/${params.id}`,
      params,
      baseURL: okmsBaseURL,
    })
  }
  // 更新用户历史会话标题
  renameQuestion(data: { id: string; title: string }) {
    return this.post({
      url: '/qa/renameQuestion',
      baseURL: okmsBaseURL,
      data,
    })
  }

  // 查询用户历史会话列表
  searchMessageList(data: ISearchMessageListParams) {
    return this.post({
      url: '/qa/listQuestionHistory',
      baseURL: okmsBaseURL,
      data,
    })
  }

  // 反馈类型
  getFeedbackTypes(params: { category: string }) {
    return this.get({
      url: '/home/getFeedbackTypes/v2',
      params,
      baseURL: kcBaseURL,
    })
  }

  // 专利报告列表
  getReportList(data: IGetListReportParams) {
    return this.post({
      url: '/report/listReport ',
      data,
      baseURL: kcBaseURL,
    })
  }

  // 我的报告-修改报告标题
  editReportTitle(params: { data: IEditAllReportParams }) {
    return this.upload({
      baseURL: kcBaseURL,
      url: '/report/saveReport',
      params,
    })
  }

  // 我的报告-删除报告
  delReport(data: { reportIds: string }) {
    return this.post({
      url: '/report/delReport',
      data,
      baseURL: kcBaseURL,
    })
  }

  // 获取系统配置
  getSysConfigList(params: { category: string }) {
    return this.get({
      url: '/home/getSysConfigList',
      params,
      baseURL: okmsBaseURL,
    })
  }

  /**
   * 提交用户反馈
   * @returns
   */
  uploadUserFeedback(data: FormData) {
    return this.post({
      url: '/home/uploadUserFeedback',
      data,
      baseURL: kcBaseURL,
      headers: {
        'Content-Type': this.ContentTypeEnum.FORM_DATA,
      },
    })
  }
}

export default new AgentApi()
