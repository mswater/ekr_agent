/*
 * @Author: LYM
 * @Date: 2023-03-10 13:37:10
 * @LastEditors: Ma MengRu
 * @LastEditTime: 2024-04-26 17:28:03
 * @Description: Please set Description
 */
export interface ISaveHistory {
  action: number
  fileName: string
  title?: string
  keyword?: string
  resCode?: string
  resName?: string
  dbCode?: string
  platformCode?: string
  platformName?: string
  url?: string
  cljName?: string // 专辑名称
  clsName?: string // 专题名称
  source: number // 访问来源:1-PC端，2-手机端，3-小程序
}
// 页面标识类型枚举
export enum SisPageNameEnum {
  radar_achieve = 'radar_achieve', // ("技术雷达##研究成果"),

  radar_policy = 'radar_policy', // ("技术雷达##相关政策"),

  radar_stadard = 'radar_stadard', // ("技术雷达##相关标准"),

  radar_trend = 'radar_trend', //("技术雷达#行业动态"),

  expert_achieve = 'expert_achieve', // ("行业专家##研究成果"),

  org_achieve = 'org_achieve', // ("行业机构##研究成果"),

  expert_trend = 'expert_trend', // ("行业专家##行业动态"),

  org_trend = 'org_trend', // ("行业机构##行业动态"),

  radar_unitedsis = 'radar_unitedsis', //("技术雷达##整体分析"),

  radar_expert = 'radar_expert', // ("技术雷达##研究学者"),

  radar_org = 'radar_org', // ("技术雷达##研究机构"),

  radar_patent = 'radar_patent', // ("技术雷达##相关专利"),

  radar_output = 'radar_output', // ("技术雷达##图表点击查询文献"),

  expert_unitedsis = 'expert_unitedsis', // ("行业专家##整体分析"),

  org_unitedsis = 'org_unitedsis', // ("行业机构##整体分析");

  keywords_latest = 'keywords_latest', // ("关键词知网节##最新文献")
}
