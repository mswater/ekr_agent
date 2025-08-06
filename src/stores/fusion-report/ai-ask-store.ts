/*
 * @Description:
 * @Author: Wu Fengmin
 * @Date: 2024-12-09 19:47:30
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-17 14:27:24
 */
import type { IStoreAiAsk } from './types'

export const useAiAskStore = defineStore({
  id: 'aiAsk',
  state: (): IStoreAiAsk => ({
    curSourceType: '', // 当前选中 上级模块
    generateFullText: false, // 生成全文
    stopGenerateFullText: false, // 停止生成全文
    pauseGenerateFullText: false, // 暂停生成全文
    continueGenerateFullText: false, // 继续生成全文
    textToChartKeywords: '', // 文本转图表 关键词
    aiTemplateType: '', // AI模版类型
    askAgainText: '', // 再次提问文本
    curPollingData: [], // 当前轮询数据
    curAskAnswerList: [], // 当前问答列表
    curAskTitleContentList: [], // 问答标题内容列表
    curOutlineTitle: '', // 当前大纲标题
    curKeyword: '', // 当前关键词
    curAnswerType: '', // 当前回答大纲类型
    curTechFourthList: [], // 当前技术第四级列表
    pollingFinished: false, // 轮询是否完成
    feedBackReturnFlag: false, //接收wps返回信息之后的递归标记
    returnFlag: false, // 发送postMessage信息的递归标记
    reportId: -1, // 报告id 融合报告添加
    searchTopicKey: '', //生成报告检索主题词
    newBuildSearches: '', //重建的检索式
    newBuildLiteratureSearches: '', //重建的文献检索式

    proffessionalSearchWord: '', // 专利检索式关键词 yutao
    professionalExtend: 1, // 专利检索式扩展 默认选中
    patent_choose: '', // PATENT_SEARCH专利检索式；PATENT_WORKSPACE 工作空间专利；PATENT_IMPORT excel导入
    patent_roomId: -1, // 选择工作空间专利

    patent_folderId: '', // 专利文件夹id
    patent_roomTaskId: '', // 专利任务id
    patent_patentSearchFormula: '', // 专利检索式公式
    patent_technicalBranchFlag: false, // 技术分支标识 专利数据 excel上传 如果有技术分支 则为true 否则为false
    tech_folderId: '', // 技术文件夹id
    tech_patentSearchFormula: '', // 技术检索式公式
    pmKey: '', // 发送postmessage的key
  }),
  persist: [
    {
      paths: [
        'textToChartKeywords',
        'proffessionalSearchWord',
        'patent_choose',
        'patent_technicalBranchFlag',
        'patent_roomId',
        'patent_folderId',
        'patent_roomTaskId',
        'patent_patentSearchFormula',
        'tech_folderId',
        'tech_patentSearchFormula',
        'newBuildSearches',
        'newBuildLiteratureSearches',
      ],
      storage: sessionStorage,
    },
  ],
})
