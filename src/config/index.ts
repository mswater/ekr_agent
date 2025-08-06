/*
 * @Description: 配置
 * @Author: Chen Fengtao
 * @Date: 2023-03-02 14:38:21
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-06-11 14:17:44
 */
import cnPatLogoDark from '@/assets/images/cn-pat-dark.png'
import cnPatLogo from '@/assets/images/cn-pat-light.png'
import eduLogoDark from '@/assets/images/edu/logo-dark.png'
import eduLogo from '@/assets/images/edu/logo.png'
import darkLogoImage from '@/assets/images/logo-min-dark.png'
import logoMinImage from '@/assets/images/logo-min.png'
import logoImage from '@/assets/images/logo.png'
import patentLogoDark from '@/assets/images/patent-logo-dark.svg'
import patentLogo from '@/assets/images/patent-logo.png'

export const websiteConfig = Object.freeze({
  title: '专利检索分析系统',
  darkLogo: darkLogoImage,
  logo: logoImage,
  logoMin: logoMinImage,
  patentLogo: patentLogo,
  patentLogoDark: patentLogoDark,
  cnPatLogo: cnPatLogo,
  cnPatLogoDark: cnPatLogoDark,

  eduLogo: eduLogo,
  eduLogoDark: eduLogoDark,

  examineVersionTitle: '专利检索分析系统（审查版）',
})

export const themeSetting = {
  primary: '#0052d9',
  primaryHover: '#196AF1',
}

// 平台代码用于登录
export const platform = 'kjpt'

// 埋点服务器地址
export const matomoConfig = {
  dev: {
    host: 'http://10.120.130.49:8066/',
    siteId: 2,
  },
  prod: {
    host: 'https://kc.cnki.net/matomo',
    siteId: 2,
  },
}
// 根据环境获取不同配置
export const getMatomoConfig = () => {
  if (import.meta.env.DEV) {
    return matomoConfig.dev
  } else if (import.meta.env.PROD) {
    return matomoConfig.prod
  }
}

// 判断登录状态的cookie
export const loginStatusCookieKey = import.meta.env.VITE_LOGIN_STATUS_COOKIE_KEY || 'LID'

// 字段类型
export const fieldTypeOption = [
  {
    label: '文本',
    value: 'text',
  },
  {
    label: '数值',
    value: 'number',
  },
  {
    label: '日期',
    value: 'date',
  },
  {
    label: '选项',
    value: 'option',
  },
  {
    label: '链接',
    value: 'link',
  },
  {
    label: '层级',
    value: 'hierarchy',
  },
]

// 字段类型映射
interface IFieldTypeMap {
  label: string
}
export const fieldTypeMap: Record<string, () => IFieldTypeMap> = {
  text: () => {
    return {
      label: '文本',
    }
  },
  number: () => {
    return {
      label: '数值',
    }
  },
  date: () => {
    return {
      label: '日期',
    }
  },
  option: () => {
    return {
      label: '选项',
    }
  },
  link: () => {
    return {
      label: '链接',
    }
  },
  hierarchy: () => {
    return {
      label: '层级',
    }
  },
}

// 语义检索当前法律状态
export const curLawStatus = [
  {
    label: '审中',
    value: '审中',
  },
  {
    label: '无权',
    value: '无权',
  },
  {
    label: '有权',
    value: '有权',
  },
]

export const getPostMessageSecParams = () => {
  const params = ['stage', 'production'].includes(import.meta.env.mode)
    ? window.location.hostname
    : '*'
  return params
}

// 报告封面BaseUrl
export const reportCoverUrl = `${import.meta.env.VITE_BASE_URL}/report/getCover?key=`

// 创建报告专利数量限制
export const CREATE_REPORT_PATENT_LIMIT = 500000
export const CREATE_REPORT_PATENT_LIMIT_STR = '500,000'
