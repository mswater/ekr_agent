/*
 * @Description: 过滤器
 * @Author: liqingying
 * @Date: 2023-03-12 22:21:12
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-03-17 10:00:39
 */

/**
 * @description: 平台类型
 */
enum platformEnum {
  NZKPT = '总库',
  NHYPT = '行业库',
}
export const platformFilter = (value: string) => {
  return platformEnum[value]
}

/**
 * @description: 检索方式
 */
enum operatorEnum {
  DEFAULT = '精确',
  FUZZY = '模糊',
  TOPRANK = '相关度',
}
export const operatorFilter = (value: string) => {
  return operatorEnum[value]
}

/**
 * @description: 按钮类型
 */
enum buttonTypeEnum {
  CAJ = 'CAJ下载',
  PDF = 'PDF下载',
  HTML = 'HTML阅读',
  READONLINE = '在线阅读',
}
export const buttonTypeFilter = (value: string) => {
  return buttonTypeEnum[value]
}

/**
 * @description: 资源类型
 */
enum resCodeEnum {
  ALL = '全部文献',
  JOURNAL = '期刊文献',
  DISSERTATION = '学位论文',
  DISSERTATION_D = '博士论文',
  DISSERTATION_M = '硕士论文',
  CONFERENCE = '会议',
  CONFERENCE_C = '国内会议',
  CONFERENCE_I = '国际会议',
  NEWSPAPER = '报纸',
  ALMANAC = '年鉴',
  BOOK = '图书',
  BOOK_B = '中文图书',
  BOOK_W = '外文图书',
  PATENT = '专利',
  PATENT_C = '中国专利',
  PATENT_O = '海外专利',
  STANDARD = '标准',
  STANDARD_SF = '国家标准',
  STANDARD_HF = '行业标准',
  VIDEO = '视频',
  ACHIEVEMENTS = '成果',
  JOURNAL_J = '学术辑刊',
  ANCIENTWORKS = '古籍',
  JOURNAL_N = '特色期刊',
  LAWS = '法律法规',
  KITBOOK = '工具书',
  STANDARD_SD = '国内标准题录',
  STANDARD_SDGW = '国外标准题录',
  JOURNAL_O = '外文期刊',
  JOURNAL_O_OLD = '外文期刊',
  LAWS_INSTANCE = '法律法规案例',
  EXPERT = '学者',
  RESEARCH_PROJECTS = '科研项目',
  JOURNAL_KP = '科普期刊',
  NEWS = '资讯',
  REPORT = '报告',
  ORGAN = '机构',
  CPTX = '规划景观图像',
  CPCG = '规划设计成果',
  CXCG = '企业管理案例',
  CACG = '建筑设计成果',
  CATX = '建筑景观图像',
}
export const resCodeFilter = (value: string) => {
  return resCodeEnum[value] || ''
}
