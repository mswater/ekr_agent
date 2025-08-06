/*
 * @Author: LYM
 * @Date: 2024-07-31 15:10:16
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-26 15:07:13
 * @Description: Please set Description
 */
export interface IStoreAgent {
  aiMessage: Array<any>
  question: string
  fenJieList: Array<any>
  checkedList: Array<any>
  disclosureList: Array<any>
  curSessionId: string
  agentUser: string
  atSelectData: Array<any>
  apiKeys: any
  changedLeftSession: string
}
export interface IStoreKcQa {
  qAType: string
  allHistoryList: Array<any>
  selectedArticle: any
  selectedQuestionAll: any
  selectedArticleTopic: Array<any>
  selectedTopic: any
  isSelectedTopic: boolean
  curSessionId: any
  delSessionId: any
  curHelper: string
  curHelperData: any
  sessionListLoading: boolean
  toggleLeft: boolean
  isHistory: any
  isShowDialog: boolean
  formType: string
  topicId: number
  topicSuccess: boolean
  topicTitle: string
  topicList: Array<any>
  isShowEkrDocument: boolean
  selectTabId: number | null
  singleQaList: Array<any>
  checkedRowKeys: Array<any>
  checkedRowsData: Array<any>
  checkUpdate: any
}
