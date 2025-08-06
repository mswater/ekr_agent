/*
 * @Author: LYM
 * @Date: 2023-09-03 20:41:18
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 15:49:28
 * @Description: 科创问答 store
 */
import { cloneDeep } from 'lodash-es'
import { defineStore } from 'pinia'
import type { IStoreKcQa } from './type'
import KcQaApi from '@/api/kc-qa/KcQaApi'
import type { ISaveHistoryQuestion } from '@/api/kc-qa/types'
import { gMessageSuccess, gMessageError } from '@/plugins/naiveMessage'
import { uuid } from '@/utils'
import { usePermission } from '@/hooks/usePermission'

export const useKcQaStore = defineStore({
  id: 'kcQa',
  state: (): IStoreKcQa => ({
    qAType: 'all',
    allHistoryList: [], // 全库历史记录
    selectedArticle: {}, // 单篇问答：选择的文献信息
    selectedQuestionAll: {}, // 全库问答：选择的问答
    selectedArticleTopic: [], // 专题问答：选择的文献信息 多篇
    selectedTopic: {}, // 专题问答：选择专题信息 文件夹信息
    isSelectedTopic: false, // 是否选中了专题
    curSessionId: {
      all: '',
      single: '',
      topic: '',
    }, // 当前会话ID
    delSessionId: {
      all: '',
      single: '',
      topic: '',
    }, // 删除session id
    curHelper: '', // 当前助手
    curHelperData: {}, // 当前助手全部数据
    sessionListLoading: false, // 回话历史loading
    toggleLeft: true, // 折叠左侧列表
    isHistory: {
      all: false,
    }, // 是否是历史记录
    isShowDialog: false, //是否开启专题弹窗
    formType: '', //专题弹窗类型
    topicId: -1, // 专题id
    topicTitle: '',
    topicSuccess: false,
    topicList: [],
    isShowEkrDocument: false, //添加文献弹窗
    selectTabId: null,
    singleQaList: [],
    checkedRowKeys: [],
    checkedRowsData: [],
    checkUpdate: '',
  }),
  getters: {},
  actions: {
    // 更新问答模式
    updatedQaType(type: string) {
      this.qAType = type
      this.updateHelper({})
    },
    // 创建SessionId
    async updatedCurSessionId(flag?: boolean) {
      // 判断是否已经登录
      const { checkLoginPermission } = usePermission()
      if (
        !checkLoginPermission({
          isAlert: true,
        })
      ) {
        return
      }
      const [error, res] = await KcQaApi.createSessionId()
      if (error) return
      if (res.code === 200) {
        this.curSessionId[this.qAType] = res.data ?? ''
        this.selectedQuestionAll = {}
        this.curHelper = ''
        this.curHelperData = {}
        this.isHistory[this.qAType] = false
        if (flag) {
          gMessageSuccess({
            content: '新建会话成功！',
          })
        }
      } else {
        gMessageError({
          content: '新建会话失败！',
        })
      }
    },
    // 获取历史会话
    async getHistoryRecodeList(type: string) {
      this.sessionListLoading = true
      const [error, res] = await KcQaApi.getHistoryRecodeList({
        category: type,
      })
      this.sessionListLoading = false
      if (error) return
      if (res.code === 200) {
        if (type === '全库') {
          this.allHistoryList = res.data.list ?? []
        }
      }
    },
    // 保存历史记录
    async saveHistoryRecode(data: ISaveHistoryQuestion, type: string) {
      const [error, res] = await KcQaApi.saveHistoryQuestion(data)
      if (error) return
      if (res.code === 200) {
        if (type === '全库') {
          if (!this.isHistory[this.qAType]) this.getHistoryRecodeList(type)
        }
      }
    },
    // 全库问答 更新选择的问题
    updateSelectedQuestionAll(data: any, isHistory: boolean) {
      this.isHistory[this.qAType] = isHistory
      const { sessionId } = data ?? {}
      this.curSessionId[this.qAType] = sessionId
      this.selectedQuestionAll = data ?? {}
    },
    // 单篇问答 更新选择的文献信息
    async updateSelectedArticle(data: any) {
      const { oneSessionId } = data ?? {}
      if (oneSessionId) {
        this.curSessionId[this.qAType] = oneSessionId
        this.selectedArticle = data ?? {}
      } else {
        this.selectedArticle = data ?? {}
        this.updateSingleQa(data.id)
      }
      console.log(this.selectedArticle, 'selectedArticle')
    },
    // 专题问答 更新选择的文献信息
    updateSelectedQuestionTopic(data: any[]) {
      console.log(data, 'data')
      this.selectedArticleTopic = data ?? []
    },
    // 建立专题和问答会话关联
    async updateTopicHistory(id: string | number) {
      await this.updatedCurSessionId()
      await KcQaApi.updateTopicHistory({
        id: id,
        sessionId: this.curSessionId[this.qAType],
      })
      this.topicList.forEach((item: any) => {
        if (item.id === id) {
          item.sessionId = this.curSessionId[this.qAType]
        }
      })
      this.selectedTopic.sessionId = this.curSessionId[this.qAType]
    },
    // 更新助手
    updateHelper(helperInfo: any) {
      this.curHelperData = helperInfo
      this.curHelper = helperInfo?.helperType || ''
    },
    //新建专题 弹窗
    updataDialog(type: boolean) {
      this.isShowDialog = type
    },
    //专题弹窗类型
    updataDialogType(value: string) {
      this.formType = value
    },
    //编辑专题id
    updataTopicId(value: number, title: string) {
      this.topicId = value
      this.topicTitle = title
    },
    //专题成功的回调
    updataTopicStatus(value: boolean) {
      this.topicSuccess = value
    },
    //专题问答 专题列表数据
    async updataTopicList() {
      const [error, res] = await KcQaApi.listTopicResources()
      if (error) return
      if (res.code == 200) {
        res.data.forEach((item: { ekrUserQaThemeRes: any[]; id: number }) => {
          if (this.selectedTopic.id && item.id === this.selectedTopic.id) {
            item.ekrUserQaThemeRes
              ? item.ekrUserQaThemeRes.forEach(its => {
                  its.checked = this.selectedArticleTopic.some((s: any) => s.id === its.id) || false
                })
              : null
            this.selectedTopic = item
          } else {
            item.ekrUserQaThemeRes
              ? item.ekrUserQaThemeRes.forEach(its => {
                  its.checked = true
                })
              : null
          }
        })
        this.topicList = res.data
      }
    },
    //单篇问答 列表数据
    async upDateSingleQaList() {
      // this.sessionListLoading = true
      const [error, res] = await KcQaApi.listSingleQa()
      // this.sessionListLoading = false
      if (!error && res.code === 200) {
        this.singleQaList = res.data
        if (this.singleQaList.length) {
          this.updateSelectedArticle(this.singleQaList[0])
        } else {
          this.selectedArticle = {}
        }
      }
    },
    // 建立单篇问答和问答会话关联
    async updateSingleQa(id: string | number) {
      await this.updatedCurSessionId()
      await KcQaApi.updateOneShotHistory({
        id: id,
        oneSessionId: this.curSessionId[this.qAType],
      })
      this.singleQaList.forEach((item: any) => {
        if (item.id === id) {
          item.oneSessionId = this.curSessionId[this.qAType]
        }
      })
      this.selectedArticle.oneSessionId = this.curSessionId[this.qAType]
    },
  },
})
