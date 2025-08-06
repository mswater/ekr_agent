/*
 * @Author: LYM
 * @Date: 2023-09-04 19:18:26
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-03-18 10:02:58
 * @Description: 科创问答 api
 */
import BaseAPI from '@/utils/http/BaseAPI'
import type {
  ISaveHistoryQuestion,
  IGetHistoryRecode,
  IGetSearchRes,
  IGetArticleAQList,
  ISaveArticleAQList,
  IFolderFileParams,
} from './types'
const kcBaseURL = import.meta.env.VITE_KC_BASE_URL
const gptBaseURL = import.meta.env.VITE_GPT_BASE_URL
class KcQaApi extends BaseAPI {
  headers = {
    'Content-Type': this.ContentTypeEnum.JSON,
  }
  // 获取内置问题
  getPresetQuestionList(data: { sourceType?: string; typeList?: string }) {
    return this.post({
      url: '/qa/listPresetQuestion',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 保存历史问题
  saveHistoryQuestion(data: ISaveHistoryQuestion) {
    return this.post({
      url: '/qa/saveQuestion',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }

  // 获取历史会话记录
  getHistoryRecodeList(data: IGetHistoryRecode) {
    return this.post({
      url: '/qa/listQuestionHistory',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 获取会话下问题答案列表信息
  getListQuestionHistoryBySessionId(data: { sessionId: string }) {
    return this.post({
      url: '/qa/listQuestionHistoryBySessionId',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }
  // 删除历史记录
  delHistoryRecode(data: { ids: string }) {
    return this.post({
      url: '/qa/delQuestion',
      baseURL: kcBaseURL,
      data,
    })
  }
  // 删除单个/多个历史记录
  delTopicQuestion(data: { ids: string }) {
    return this.post({
      url: '/qa/delTopicQuestion',
      baseURL: kcBaseURL,
      data,
    })
  }
  // 创建会话id
  createSessionId() {
    return this.post({
      url: '/qa/getNewSessionID',
      baseURL: kcBaseURL,
    })
  }

  // 根据用户画像获取关键词
  getRecommendWordsByUserAction() {
    return this.get({
      url: '/homesearch/recommendWords',
      baseURL: kcBaseURL,
    })
  }

  // 一框检索获取数据
  getSearchRes(data: IGetSearchRes) {
    return this.post({
      url: '/homesearch/searchRes',
      baseURL: kcBaseURL,
      headers: this.headers,
      data,
    })
  }

  // 获取知网节智能速读问题答案
  geArticleQuestionAnswerList(data: IGetArticleAQList) {
    return this.post({
      url: '/qa/listArticleQuestionAnswer',
      baseURL: kcBaseURL,
      headers: this.headers,
      data,
    })
  }

  // 保存知网节智能速读问题答案
  saveArticleQuestionAnswer(data: ISaveArticleAQList) {
    return this.post({
      url: '/qa/saveArticleQuestionAnswer',
      baseURL: kcBaseURL,
      headers: this.headers,
      data,
    })
  }

  // 获取参考文献
  getPaperRecall(data: { sentence: string }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/homesearch/paperRecall',
      data,
      headers: this.headers,
    })
  }

  // 获取问题模板
  getPrompt(data: { input: string }) {
    return this.post({
      baseURL: gptBaseURL,
      url: '/get_prompt',
      data,
      headers: this.headers,
    })
  }

  // 答案打标
  dataTracing(data: { answer: string; target: any[]; markerJumping?: number }) {
    return this.post({
      baseURL: gptBaseURL,
      url: '/data_tracing',
      data,
      headers: this.headers,
    })
  }

  // 建立专题和问答会话关联
  updateTopicHistory(data: { id: string | number; sessionId: string }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/qa/updateTopicHistory',
      data,
    })
  }

  // 建立单篇和问答会话关联
  updateOneShotHistory(data: { id: string | number; oneSessionId: string }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/qa/updateOneShotHistory',
      data,
    })
  }

  // 查询问答本地上传资源路径
  getFileNameUrl(data: { fileId: string }) {
    return this.get({
      baseURL: kcBaseURL,
      url: '/qaCorpus/getFileNameUrl',
      params: data,
    })
  }

  // 查询文献内容总结打标状态
  queryMarkingStatus(data: { ids: string; markingStatus: number }) {
    return this.get({
      baseURL: kcBaseURL,
      url: '/qa/queryMarkingStatus',
      params: data,
    })
  }

  /***************** 个人知识库 START ***********************/
  // 文件夹列表
  getFolderList() {
    return this.get({
      url: '/qaCorpus/listQaCorpusFolder',
      baseURL: kcBaseURL,
    })
  }

  // 添加文件夹
  addFolder(data: { name: string }) {
    return this.post({
      url: '/qaCorpus/addQaCorpusFolder',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 删除文件夹
  delFolder(data: { folderIds: string }) {
    return this.post({
      url: '/qaCorpus/delQaCorpusFolder',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 重命名
  renameFolder(data: { folderId: number; name: string }) {
    return this.post({
      url: '/qaCorpus/renameQaCorpusFolder',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 获取文件
  getFieldList(data: { folderId?: string | number }) {
    return this.post({
      url: '/qaCorpus/getFileList',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }

  // 删除文件
  delFile(data: { fileIds: string }) {
    return this.post({
      url: '/qaCorpus/deleteFileByIds',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 移动文件
  moveFileToFolder(data: { folderId: number; fileIds: string }) {
    return this.post({
      url: '/qaCorpus/moveCorpusFileToFolder',
      baseURL: kcBaseURL,
      data,
    })
  }

  // 上传文件
  uploadFiles(params: {
    data: {
      folderId?: string | number
      files: File
    }
  }) {
    return this.upload({
      baseURL: kcBaseURL,
      url: '/qaCorpus/uploadFile',
      params,
    })
  }

  // 添加素材
  saveMaterial(data: { name: string; type: string; content: string; source: string }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/report/saveMaterial',
      data,
    })
  }

  // 获取存储空间
  getUsedSpaceSize() {
    return this.post({
      baseURL: kcBaseURL,
      url: '/qaCorpus/getUsedSpaceSize',
    })
  }

  // 获取文件夹及文件tree
  getFolderFileTree() {
    return this.post({
      baseURL: kcBaseURL,
      url: '/qaCorpus/getFolderFileTree',
    })
  }

  // 获取文件夹内文件列表
  getFolderFileList(data: IFolderFileParams) {
    return this.post({ baseURL: kcBaseURL, url: '/qaCorpus/getFolderFileList', data })
  }
  //科创问答 ka-qa-new
  //新建 保存专题
  saveTopic(data: { title: string }) {
    return this.post({ baseURL: kcBaseURL, url: '/qa/savetTopic', data })
  }
  //查询所有专题
  listTopic() {
    return this.get({ url: '/qa/listTopic', baseURL: kcBaseURL })
  }
  //删除专题
  deteleTopic(data: { id: number | string; status: number }) {
    return this.put({ url: 'qa/deleteTopic', baseURL: kcBaseURL, data })
  }
  //查询专题下的所有资源
  listTopicRes(data: { themeId: null | number; source: string }) {
    if (data.source) {
      return this.get({
        url: `/qa/listTopicRes?themeId=${data.themeId}&source=${data.source}`,
        baseURL: kcBaseURL,
      })
    } else {
      return this.get({
        url: `/qa/listTopicRes?themeId=${data.themeId}`,
        baseURL: kcBaseURL,
      })
    }
  }
  //查询问答本地上传资源列表展示
  getQuestionsAnswers(data: any) {
    return this.get({
      url: '/qaCorpus/getQuestionsAnswers',
      baseURL: kcBaseURL,
      params: data,
    })
  }
  // 保存资源
  savetTopicRes(data: string) {
    return this.post({ baseURL: kcBaseURL, url: '/qa/savetTopicRes', data, headers: this.headers })
  }
  //获取我的收藏列表
  getMyTopicFavoriteList(data: {
    currentPage: number
    pageFlag: number
    pageSize: number
    keyword: string
  }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/personalCenter/getMyTopicFavoriteList',
      data,
      headers: this.headers,
    })
  }
  //获取我的下载列表
  listPersonalVisitHistory(data: { currentPage: number; pageSize: number; title: string }) {
    return this.post({
      baseURL: kcBaseURL,
      url: '/qa/listPersonalVisitHistory',
      data,
    })
  }
  //修改专题
  updateTopic(data: { title: string; id: number }) {
    return this.put({ baseURL: kcBaseURL, url: '/qa/updateTopic', data })
  }
  //删除专题下的列表资源
  deleteTopicRes(data: any) {
    return this.put({ url: '/qa/deleteTopicRes', baseURL: kcBaseURL, data })
  }
  //专题数据
  listTopicResources() {
    return this.get({ url: '/qa/listTopicResources?type=1', baseURL: kcBaseURL })
  }
  //单篇问答数据
  listSingleQa() {
    return this.get({ url: '/qa/listOneShotResources?type=2', baseURL: kcBaseURL })
  }
  //添加文献搜索结果
  addDocmentSearchResult(data: any) {
    return this.post({
      url: '/homesearch/searchRes',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }
  //文献 获取资源列表接口
  getSourceList(data: any) {
    return this.post({
      url: '/homesearch/appointSourcelist',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }
  /***************** 个人知识库 END ***********************/

  // 问答模块，获取图表类型答案
  getAskChartData(data: {
    title?: string
    chartType?: string
    topicCode?: string
    pageSize?: number | string
    v?: number
  }) {
    return this.post({ baseURL: kcBaseURL, url: '/qa/groupResult', data, headers: this.headers })
  }

  // 点赞/不喜欢
  updateQuestion(data: { sessionId: string; likeType: number; likeDetails: string }) {
    return this.post({
      url: '/qa/updateQuestion',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }
}

export default new KcQaApi()
