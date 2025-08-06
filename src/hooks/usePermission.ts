import { gAlertWarning } from '@/plugins/naiveALert'
import { gMessageWarning } from '@/plugins/naiveMessage'
import { useLoginStore } from '@/stores/login'
import Cookies from 'js-cookie'

// 重复弹框问题
let count = 0

export const usePermission = () => {
  // 根据用户类型判断权限
  const checkLoginPermission = (params?: any) => {
    const { type, isAlert, callback = function () {} } = params ?? {}
    const loginStore = useLoginStore()
    if (loginStore.isLogin) {
      loginStore.updateUserType()
      // 未绑定机构的个人账号
      if (loginStore.userType === 'personal') {
        isAlert &&
          count === 0 &&
          gAlertWarning({
            title: '提示',
            content: '该账号未绑定机构，跳转到【我的账户】页面进行绑定',
            positiveText: '确 认',
            negativeText: '取 消',
            onPositiveClick: function (e: any) {
              window.open(import.meta.env.VITE_ACCOUNT_URL, '_blank')
              count = 0
              e.stopPropagation()
              callback(false)
            },
            onNegativeClick: function () {
              count = 0
              callback(true)
            },
            onClose: function () {
              count = 0
              callback(true)
            },
          })

        if (isAlert) {
          // 1天提醒一次
          Cookies.set('PERSON_ALTER', true, { expires: 1 })
          count++
        }

        return false
      } else if (loginStore.userType === 'org') {
        // 机构账号
        count === 0 &&
          gAlertWarning({
            title: '提示',
            content: '请登录已绑定机构的个人账号',
            positiveText: '确 认',
            negativeText: '取 消',
            onPositiveClick: function (e: any) {
              window.Ecp_ShowLoginLayer2(2)
              count = 0
              e.stopPropagation()
              callback(false)
            },
            onNegativeClick: function () {
              count = 0
              callback(true)
            },
            onClose: function () {
              count = 0
              callback(true)
            },
          })
        count++
        return false
      }
    } else {
      // 未登录状态，直接输入个人中心url，弹框
      if (type === 'unLoginAlert') {
        count === 0 &&
          gAlertWarning({
            title: '提示',
            content: '请登录已绑定机构的个人账号',
            positiveText: '确 认',
            negativeText: '取 消',
            onPositiveClick: function (e: any) {
              window.Ecp_ShowLoginLayer2(2)
              count = 0
              e.stopPropagation()
            },
            onNegativeClick: function () {
              count = 0
            },
            onClose: function () {
              count = 0
            },
          })
        count++
      } else {
        gMessageWarning({
          content: '请先登录',
        })
        const timer = setTimeout(function () {
          window.Ecp_ShowLoginLayer2(2)
          clearTimeout(timer)
        })
      }

      return false
    }

    return true
  }

  return {
    checkLoginPermission,
  }
}

// 权限码对照表
export enum EPermissionRightsCode {
  SEARCH_RESULT = 'search:result', // 结果页面检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_DF = 'search:def', // 快速检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_ADV = 'search:adv', // 高级检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_PRO = 'search:pro', // 专业检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_BATCH = 'search:batch', // 批量检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_SIMILAR = 'search:similar', // 相似检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_LEGAL = 'search:legal', // 法律与事务信息检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_EXT = 'search:ext', // 扩展检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_LITERATURE = 'search:literature', // 科技文献检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_AI = 'search:ai', // 智能检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_PIC = 'search:pic', // 图片检索 FreeTrial;Simple;Standard;Advanced
  SEARCH_INDUSTRY = 'search:industry', // 专题检索 FreeTrial;Simple;Standard;Advanced
  DOWNLOAD_PDF_SIMPLE = 'download:pdf:simple', // 专利PDF原文_500条/天 Simple
  DOWNLOAD_PDF_STD = 'download:pdf:std', // 专利PDF原文_5000条/天 Standard
  DOWNLOAD_PDF_ADV = 'download:pdf:adv', // 专利PDF原文_1万条/天 Advanced
  DOWNLOAD_PDF_TRIAL = 'download:pdf:trial', // 专利PDF原文_10000条/天 FreeTrial
  DOWNLOAD_LITERATURE_SIMPLE = 'download:literature:simple', // 非专利文献_5000页 Simple
  DOWNLOAD_LITERATURE_STD = 'download:literature:std', // 非专利文献_10000页 Standard
  DOWNLOAD_LITERATURE_ADV = 'download:literature:adv', // 非专利文献_30000页 Advanced
  EXPORT_FIELD_SIMPLE = 'export:field:simple', // 专利字段_5000条/天 Simple
  EXPORT_FIELD_STD = 'export:field:std', // 专利字段_5万条/天 Standard
  EXPORT_FIELD_ADV = 'export:field:adv', // 专利字段_10万条/天 Advanced
  EXPORT_FIELD_TRIAL = 'export:field:trial', // 个人容量_50万条 FreeTrial
  ANALYSIS_CHART = 'analysis:chart', // 图表分析 FreeTrial;Simple;Standard;Advanced
  ANALYSIS_TABLE = 'analysis:statistic', // 专利分析报告 FreeTrial;Standard;Advanced
  ROOM_PATENT_SIMPLE = 'room:patent:simple', // 工作空间 个人容量_10万条 Simple
  ROOM_PATENT_STD = 'room:patent:std', // 工作空间 个人容量_30万条 Standard
  ROOM_PATENT_ADV = 'room:patent:adv', // 工作空间 个人容量_50万条 Advanced
  ROOM_PATENT_TRIAL = 'room:patent:trial', // 工作空间 个人容量_10万条 FreeTrial
  ROOM_FIELD_SIMPLE = 'room:field:simple', // 工作空间 自定义字段_30个 Simple
  ROOM_FIELD_STD = 'room:field:std', // 工作空间 自定义字段_30个 Standard
  ROOM_FIELD_ADV = 'room:field:adv', // 工作空间 自定义字段_50个 Advanced
  ROOM_FIELD_TRIAL = 'room:field:trial', // 工作空间 自定义字段_50个 FreeTrial
  ROOM_FIELD_LABEL = 'room:field:label', // 工作空间 专利标引 FreeTrial;Simple;Standard;Advanced
  APPLY_EVAL = 'apply:eval', // 申请前评估 FreeTrial;Standard;Advanced
  PTA_PRO_REVIEW = 'pta:pro:review', // 专业审查版 ProReview
}

// 权限类型name映射
export enum ERightTypesForName {
  FreeTrial = '检索分析版-免费试用版',
  Simple = '检索分析版-精简版',
  Standard = '检索分析版-标准版',
  Advanced = '检索分析版-高级版',
  ProReview = '专业审查版',
}

// 权限类型code映射
export enum ERightTypesForCode {
  FreeTrial = 'FreeTrial',
  Simple = 'Simple',
  Standard = 'Standard',
  Advanced = 'Advanced',
  ProReview = 'ProReview',
}

// 权限提示
export const rightTips = {
  openStandardOrAdvanced: '当前账号不支持该功能，请开通标准版或高级版。',
  openProfessional: '当前账号不支持该功能，请开通专业审查版',
  openSearchAnalysis: '当前账号不支持该功能，请开通检索分析版',
}
