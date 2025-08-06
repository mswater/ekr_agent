/*
 * @Description:
 * @Author: Xie YiMing
 * @Date: 2023-08-17 15:55:21
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 16:44:11
 */
import BaseAPI from '@/utils/http/BaseAPI'
import type {
  IAddReportFolderParams,
  ICreateReportParams,
  IDelReportFolderParams,
  IEditReportParams,
  IGetAllReportListParams,
  IGetMaterialListParams,
  IGetReportDetailParams,
  IMoveReportToFolder,
  IRenameReportFolderParams,
  IListQuestionHistoryByReportId,
  IUpdateQuestionHistory,
} from './types'
const kcBaseURL = import.meta.env.VITE_KC_BASE_URL
const baseURL = import.meta.env.VITE_BASE_URL

class ReportApi extends BaseAPI {
  headers = {
    'Content-Type': this.ContentTypeEnum.JSON,
  }

  /**
   * 我的报告模块
   */

  // 我的发起、全部报告列表
  getAllReportList(data: IGetAllReportListParams) {
    return this.post({
      url: '/report/listReport',
      baseURL,
      data,
    })
  }

  // 我的报告统计
  getReportStat() {
    return this.post({
      url: '/report/myReportStat',
      baseURL,
    })
  }

  // 获取创建报告条件信息
  getReportConditions() {
    return this.get({
      url: '/report/reportDict',
    })
  }

  // 创建本地报告
  createLocalReport(params: { data: ICreateReportParams }) {
    return this.upload({
      baseURL,
      url: '/report/saveLocalReport',
      params,
    })
  }

  // 新建在线报告
  createOnlineReport(params: { data: ICreateReportParams }) {
    return this.upload({
      baseURL,
      url: '/report/addOnlineReport',
      params,
    })
  }

  // 获取报告详情
  getReportDetail(params: IGetReportDetailParams) {
    return this.get({
      url: '/report/reportDetail',
      params,
    })
  }

  // 获取报告文件夹列表
  getReportFolderList() {
    return this.get({
      url: '/report/listReportFolder',
      baseURL,
    })
  }

  // 添加报告文件夹
  addReportFolder(data: IAddReportFolderParams) {
    return this.post({
      url: '/report/addReportFolder',
      baseURL,
      data,
    })
  }

  // 删除报告文件夹
  deleteReportFolder(data: IDelReportFolderParams) {
    return this.post({
      url: '/report/delReportFolder',
      baseURL,
      data,
    })
  }

  // 重命名报告文件夹
  renameReportFolder(data: IRenameReportFolderParams) {
    return this.post({
      url: '/report/renameReportFolder',
      baseURL,
      data,
    })
  }

  // 移动报告到新文件夹
  moveReportToFolder(data: IMoveReportToFolder) {
    return this.post({
      url: '/report/moveReportToFolder',
      baseURL,
      data,
    })
  }

  // 获取素材库
  getMaterialList(params?: IGetMaterialListParams) {
    return this.get({
      url: '/report/listMaterial',
      params,
    })
  }

  // 删除素材库
  delMaterial(params: { ids: string }) {
    return this.post({
      url: '/report/delMaterial',
      baseURL,
      params,
    })
  }

  // 编辑素材库
  editMaterial(params: { id: number | string; name: string; content?: string }) {
    return this.post({
      url: '/report/updateMaterial',
      baseURL,
      params,
    })
  }

  // 删除报告
  delReport(params: { reportIds: string }) {
    return this.post({
      url: '/report/delReport',
      baseURL,
      params,
    })
  }

  // 获取封面模板列表
  getCoverTemplateList() {
    return this.get({
      url: '/report/listCoverTemplates',
    })
  }

  // 素材库类型
  getMaterialSourceList() {
    return this.get({
      url: '/report/materialSourceList',
    })
  }

  // 获取报告状态
  getReportCheckStatusList() {
    return this.get({
      url: '/report/reportCheckCode',
    })
  }

  // 更新报告状态
  updateReportStatus(params: { reportIds: string | number; status: string }) {
    // status: 已发布-Published、未通过-Reject、完成-Finish、审核中（请求发布）-Audi
    return this.post({
      url: '/report/updateReportPublishStatus',
      baseURL,
      params,
    })
  }

  // 新建封面、新建报告
  createNewFile(params: { templateName?: string; newName?: string; reportId?: string }) {
    return this.get({
      url: '/report/createNewFile',
      baseURL,
      params,
    })
  }

  // 编辑报告基本信息
  editReportBaseInfo(params: { data: IEditReportParams }) {
    return this.upload({
      baseURL,
      url: '/report/saveReport',
      params,
    })
  }

  // 保存封面
  saveCover(params: { fileId: string }) {
    return this.get({
      url: '/report/saveCover',
      baseURL,
      params,
    })
  }

  // 获取大纲级别
  getOutlineLevel() {
    return this.get({
      url: 'report/outlineLevels',
      baseURL,
    })
  }

  // 获取模板大纲列表
  getOutlineList() {
    return this.get({
      url: 'report/listOutline',
      baseURL,
    })
  }

  // 获取模板大纲详情
  getOutlineDetail(params: { id: string | number }) {
    return this.get({
      url: 'report/outlineDetail',
      baseURL,
      params,
    })
  }

  // 获取模板大纲详情
  oneBuildReport(data: FormData) {
    return this.post({
      url: '/report/oneBuildReport',
      data,
      headers: {
        'Content-Type': this.ContentTypeEnum.FORM_DATA,
      },
    })
  }

  // 构建报告（直接通过下载接口下载 pdf）
  oneBuildReportToDownload(data: any) {
    return this.post({
      url: '/report/oneBuildReportToDownload',
      data,
      headers: {
        'Content-Type': this.ContentTypeEnum.FORM_DATA,
      },
    })
  }

  // 一键创建报告
  oneBondGenerationReport(data: FormData) {
    return this.post({
      url: '/report/oneBuildReportWithReport',
      data,
      headers: {
        'Content-Type': this.ContentTypeEnum.FORM_DATA,
      },
    })
  }

  // 新建在线报告
  addReport(data: any) {
    return this.post({
      url: '/report/addReport',
      baseURL,
      data,
    })
  }

  // 获取问答模版
  getGptModelList() {
    return this.post({
      url: '/report/gptModelList',
    })
  }

  // 更新报告配置项
  updateReportQueryConfig(data: { id: number; queryJson: String }) {
    return this.post({
      url: '/report/updateReportQueryConfig',
      data,
      headers: {
        'Content-Type': this.ContentTypeEnum.JSON,
      },
    })
  }

  /**
   * 根据报告ID获取问题历史记录
   *
   * @param data 包含报告ID的对象
   * @returns 返回问题历史记录的数据
   */
  listQuestionHistoryByReportId(data: IListQuestionHistoryByReportId) {
    // 发送POST请求，获取问题历史记录
    return this.post({
      url: '/qa/listQuestionHistoryByReportId',
      baseURL,
      data,
      headers: this.headers,
    })
  }

  /**
   * 更新问题历史记录
   *
   * @param data 包含问题ID和问题内容的对象
   * @param data.id 问题ID
   * @param data.question 问题内容
   * @returns 更新后的结果
   */
  updateQuestionHistory(data: IUpdateQuestionHistory) {
    return this.post({
      url: '/qa/updateQuestion',
      baseURL,
      data,
      headers: this.headers,
    })
  }

  // 智能体创建报告
  createReportFromAgent(data: any) {
    return this.post({
      url: '/report/oneBuildReportSimpleWithJson',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }

  // 下载智能体报告
  downloadReportFromAgent(data: any) {
    return this.post({
      url: '/report/oneBuildReportToDownloadWithJson',
      baseURL: kcBaseURL,
      data,
      headers: this.headers,
    })
  }
}

export default new ReportApi()
