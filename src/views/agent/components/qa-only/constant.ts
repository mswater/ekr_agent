/*
 * @Description:
 * @Author: liqingying
 * @Date: 2024-12-13 15:15:48
 * @LastEditors: liqingying
 * @LastEditTime: 2025-02-26 09:36:41
 */
// 不显示参考文献
// 要点提炼 内容解释 多语翻译 内容扩充 学者分析 权威机构 研究趋势
export const hideReferences = [
  'keyPoint',
  'contentExplain',
  'multiLang',
  'contentExtend',
  'scholarlyAnalysis',
  'authoritativeInstitutions',
  'researchTrends',
]

// 显示图表
// 学者分析 权威机构 研究趋势
export const showChart = ['scholarlyAnalysis', 'authoritativeInstitutions', 'researchTrends']

// 使用问答模板
// 内容解释 多语翻译
export const isPrompt = ['contentExplain', 'multiLang']

// 显示科创内容
// 主题分析 技术追踪 全景报告 智能选题
export const showKcContent = [
  'TopicAnalysis',
  'TechnologyTracking',
  'PanoramicReport',
  'IntelligentTopicSelection',
]

// 期刊文献 会议 论文 报纸
export const showResCodes = [
  'JOURNAL',
  'CONFERENCE',
  'CONFERENCE_C',
  'CONFERENCE_I',
  'DISSERTATION',
  'DISSERTATION_D',
  'DISSERTATION_M',
  'NEWSPAPER',
]
