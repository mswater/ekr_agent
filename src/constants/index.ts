/*
 * @Author: LYM
 * @Date: 2024-11-12 15:37:09
 * @LastEditors: LYM
 * @LastEditTime: 2025-05-19 10:19:02
 * @Description: 项目常量
 */
// word模板引擎渲染数据类型
export enum EWordEngineDataType {
  List = 'list',
  Txt = 'txt',
  LinkTxt = 'linkTxt',
  HtmlTxt = 'htmlTxt',
  Table = 'table',
  Pic = 'pic',
}

// 专利详情模块类型英文
export enum EPatentDetailModuleEnType {
  Abstract = 'abstract',
  Claims = 'claims',
  Instructions = 'instructions',
  Figures = 'figures',
  Pdf = 'pdf',
  PatentValue = 'patentValue',
  LawInfo = 'lawInfo',
  CiteInfo = 'citeInfo',
  KinPatent = 'kinPatent',
  SimilarPatent = 'similarPatent',
  SimilarLiterature = 'similarLiterature',
}

// 专利详情模块类型中文
export enum EPatentDetailModuleZhType {
  Abstract = '摘要',
  Claims = '权利要求',
  Instructions = '说明书',
  Figures = '附图',
  Pdf = 'PDF',
  PatentValue = '专利价值',
  LawInfo = '法律信息',
  CiteInfo = '引用信息',
  KinPatent = '同族专利',
  SimilarPatent = '相似专利',
  SimilarLiterature = '相似文献',
}

// ai问答类型
export enum EAiAskType {
  TechLife = 'techLife',
  TechCon = 'techCon',
  TechTrend = 'techTrend',
  ApplyAnay = 'applyAnay',
  PersonAnay = 'personAnay',
  ProvinceArea = 'provinceArea',
  WordArea = 'wordArea',
  AveragePatentValueAnalysis = 'averagePatentValueAnalysis',
  ClassicLiterature = 'classicLiterature', // 经典文献  文献分析
  AcademicExperts = 'academicExperts', // 学术专家  文献分析
  LeadingInstitutions = 'leadingInstitutions', // 领军机构  文献分析
  ArticleResearchTrends = 'articleResearchTrends', // 研究趋势  文献分析
  ResearchDirection = 'researchDirection', // 研究方向  文献分析
  LiteratureCount = 'literatureCount', // 文献数量  文献分析
  GeneralReportCommon = 'generalReportCommon', // 生成报告，通用报告
  GeneralReportTech = 'generalReportTech', // 生成报告，技术分析报告
  GenerateOutlineCommon = 'generateOutlineCommon', // 大纲生成，通用报告
  GenerateOutlineTech = 'generateOutlineTech', // 大纲生成，技术分析报告
  ScholarlyAnalysis = 'scholarlyAnalysis', // 学术分析  全库问答
  AuthoritativeInstitutions = 'authoritativeInstitutions', // 权威机构  问答
  ResearchTrends = 'researchTrends', // 研究趋势  问答
  AcademicContext = 'academicContext', // 学术脉络  问答
  DocumentAbbreviation = 'documentAbbreviation', //文档缩写 单篇问答
  TechnologyOverview = 'technologyOverview', // 技术简介 技术问答
  CurrentTechnologyStatus = 'currentTechnologyStatus', // 技术现状 技术问答
  TechnologyFuture = 'technologyFuture', // 技术前景 技术问答
  TechnologyBreakdown = 'technologyBreakdown', // 技术分解 技术问答
  SimilarRelatedTechnologies = 'similarRelatedTechnologies', // 相似相关技术 技术问答
  ApplicationValue = 'applicationValue', // 应用价值 技术问答
  TechnologyAdvantagesAndDisadvantages = 'technologyAdvantagesAndDisadvantages', // 技术优劣势 技术问答
  ApplicationFields = 'applicationFields', // 应用领域 技术问答
  KeyPoint = 'keyPoint', // 要点提炼
  ContentExplain = 'contentExplain', // 内容解释
  MultiLang = 'multiLang', // 多语翻译
  ContentExtend = 'contentExtend', // 内容扩充
  PanoramicReport = 'PanoramicReport', // 全景报告
}

// 报告类型
export enum EReportCategory {
  CommonReport = '通用报告',
  PanoramaReport = '全景报告',
  AcademicReport = '学术快报',
  DynamicReport = '动态快报',
  LiteratureReview = '文献综述',
  SimplifiedReport = '一键简报',
}

// wps文档修改类型
export enum EditActionType {
  '续写' = '续写',
  '润色' = '润色',
  '扩写' = '扩写',
  '缩写' = '缩写',
  '总结' = '总结',
  '续写本章' = '续写本章',
  '以文生图' = '以文生图',
}

export enum ENoteType {
  AllNote = 0, // 全部笔记
  UnderlineNote = 1, // 划线笔记
  HighlightNote = 2, // 高亮笔记
  ExcerptNote = 3, // 摘录笔记
  WordNote = 4, // 划词笔记
  CommentNote = 5, // 批注笔记
  ParagraphNote = 6, // 段落笔记
  ImgNote = 7, // 图片笔记
  ScrawlsNotes = 8, // 涂鸦笔记
}

// 笔记类型
export const patNoteTypeOptions = ref([
  {
    label: '全部',
    value: ENoteType.AllNote,
  },
  {
    label: '划线',
    value: ENoteType.UnderlineNote,
  },
  {
    label: '批注',
    value: ENoteType.CommentNote,
  },
])

// 笔记类型
export const noteTypeOptions = ref([
  {
    label: '全部',
    value: ENoteType.AllNote,
  },
  {
    label: '划线',
    value: ENoteType.UnderlineNote,
  },
  {
    label: '高亮',
    value: ENoteType.HighlightNote,
  },
  {
    label: '摘录',
    value: ENoteType.ExcerptNote,
  },
  {
    label: '划词笔记',
    value: ENoteType.WordNote,
  },
])
