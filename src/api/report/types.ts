/*
 * @Author: LYM
 * @Date: 2023-03-30 09:22:02
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-27 14:18:17
 * @Description: 个人中心类型
 */

/**
 * 收藏模块
 */

// 获取收藏列表
export interface ICollectedParams {
  currentPage?: number
  pageSize?: number
  keyword?: string
  sort?: string
  sequence?: string
  folderId?: number | string
}

// 添加收藏
export interface IAddCollectedParams {
  folderId: number
  title: string
  fileName: string
  resType: string
  dbCode: string
  jsonData: string
  tableName: string
  pubTime: string
}

// 取消收藏
export interface ICancelCollectedParams {
  fileNames: string
}

// 获取我的收藏夹列表
export interface ICollectedFolderParams {
  pageFlag?: number // 0不分页 1 分页
  currentPage?: number
  pageSize?: number
  folderName?: string
}

// 添加|编辑收藏夹
export interface IAddEditCollectedFolderParams {
  folderId?: number
  folderName: string
}

// 删除收藏夹
export interface IDeleteCollectedFolderParams {
  folderIds: string
}

/**
 * 订阅模块
 */

// 学者订阅
export interface IAddSubscribeAuthorParams {
  currentPage?: number
  pageSize?: number
  authorName: string
  authorCode: string
  orgName?: string
  orgCode?: string
  researchField?: string
  sort?: string
  sequence?: string
}

export interface IDelSubscribeAuthorParams {
  authorCodes: string
  sort?: string
  sequence?: string
}

export interface ISubscribeAuthorListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

export interface ISubscribeAuthorDetailParams {
  authorCode: string
}

export interface ISubscribeAuthorResListParams {
  currentPage?: number
  pageSize?: number
  authorCode?: string
  authorName?: string
  resCode?: string
  onlyFirstAuthor?: string // 'Y'或者'N'
  sort?: string
  sequence?: string
  isRecommendAuthor?: boolean
}

export interface ISubscribeAuthorRecommendParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  resCode?: string
  onlyFirstAuthor?: string
}

// 机构订阅
export interface ISubscribeOrgListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  authorCode?: string
  authorName?: string
}

export interface ISubscribeOrgDetailParams {
  orgCode: string
  orgName?: string
}

export interface ISubscribeOrgResListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  orgCode?: string
  orgName?: string
  resCode?: string
  subject?: string | null
  isRecommendOrg?: boolean
}

export interface ISubscribeOrgRecommendParams {
  currentPage?: number
  pageSize?: number
  orgCode: string
  resCode?: string
  subject?: string
  sort?: string
  sequence?: string
}

export interface IGetSubjectFieldListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  orgCode?: string
  resCode?: string
  subject?: string
}

export interface IAddSubscribeOrgSaveParams {
  orgName?: string
  orgCode?: string
}

export interface IDeleteSubscribeOrgParams {
  orgCodes: string
}

export interface ISubscribeOrgSearchParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  orgName: string
  condition?: number
}

export interface ISubscribeAuthorSearchListParams {
  currentPage?: number
  pageSize?: number
  authorName: string
  orgName?: string
  field?: string
  sort?: string
  sequence?: string
  authorCondition?: number
  orgCondition?: number
}

export interface ICooperativeAuthorListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  authorCode?: string
  authorName?: string
  resCode?: string
  onlyFirstAuthor?: string // 'Y'或者'N'
}

/**
 * 期刊订阅
 */
export interface IResearchFieldTree {}

export interface IGetSubscribeJournalList {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

export interface IAddSubscribeJournalParams {
  currentPage?: number
  pageSize?: number
  journalName: string
  journalCode: string
  researchField?: string
  sort?: string
  sequence?: string
}

export interface ICooperativeOrgListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  orgCode?: string
  resCode?: string
  subject?: string
}

export interface IDeleteSubscribeJournalParams {
  JournalCodes: string
}

export interface IGetSubscribeJournalDetailParams {
  journalCode?: string
  journalName?: string
}

export interface ISubscribeJournalSearchListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  journalName?: string
  field?: string
  isFirstPublished?: string
  filter?: string
  isCore?: string
}
export interface ISubscribeJournalCatalogueListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  journalName?: string
  journalCode?: string
}

export interface ISubscribeJournalResListParams {
  currentPage?: number
  pageSize?: number
  journalCode?: string
  journalName?: string
  resCode?: string
  sort?: string
  sequence?: string
  isRecommendJournal?: boolean
}

export interface IGetSubscribeJournalRecommendListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

// 领域订阅
export interface ISubscribeSubjectListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

export interface IAddSubscribeSubjectSaveParams {
  subjectId?: number
  subjectName?: string
  searchQuery?: string
  queryJson?: string
}

export interface IDeleteSubscribeSubjectParams {
  subscribeIds: string
}

export interface IGetSubscribeSubjectDetailParams {
  subscribeId?: number
  fromTable?: number
}

export interface IGetSubscribeSubjectResListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  subscribeId?: number
  isRecommendTopic?: boolean
  fromTable?: number
}

export interface IGetSubscribeSubjectRecListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

/**
 * 首页
 */

export interface IGetReadHistoryInfoParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  year: string
  month: string
  day?: string
}

export interface IGetNotesList {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  time?: string
  year?: string
  startTime?: string
  endTime?: string
}
export interface IAddNote {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  title: string
  note: string
}

export interface IDelNote {
  noteIds: string
}

export interface IKnowledgeRecommendParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
}

export interface IStructureHotDownloadListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  num?: number
}

/**
 * 我的报告
 */

export interface IGetAllReportListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  category?: string
  status?: string
  checkCode?: number | null
  permission?: string
  userCode?: string
  orgCode?: string
  finishMsg?: string
  auditMsg?: string
  source?: string
  belongCategory?: string
  permissionMsg?: string
  industry?: string
  area?: string
}

export interface IGetReportDetailParams {
  reportId: string | number | null
}

export interface ICreateReportParams {
  title: string
  category: string | null
  permission: string | number | null
  industry: string | null
  area: string | null
  coverFile?: any
  file?: any
  status?: number | string
  coverFileKey?: string
}

export interface IAddReportFolderParams {
  name?: string
}

export interface IDelReportFolderParams {
  folderIds: string
}

export interface IRenameReportFolderParams {
  folderId: number
  name: string
}

export interface IMoveReportToFolder {
  reportIds: string
  folderId: number
}
export interface IGetMaterialListParams {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  name?: string
  source?: string | null
  startDate?: string
  endDate?: string
}

export interface IEditReportParams {
  reportId: number | string
  title: string
  category: string | null
  permission: string | number | null
  industry: string | null
  area: string | null
  coverFile?: any
  coverFileKey?: string
  finishMsg?: string
}

export interface IReportParams {
  title?: string | null
  category?: string | null
  permission?: string | null
  industry?: string | null
  area?: string | null
  source?: string
  template?: string
  data: any
}
export interface IListQuestionHistoryByReportId {
  currentPage?: number
  pageSize?: number
  sort?: string
  sequence?: string
  reportId?: number
  category?: string
  question?: string
  sessionId?: string
  fileName?: string
}

export interface IUpdateQuestionHistory {
  reportId?: number
  category?: number
  sessionId?: string
  question?: string
  answer?: string
  fileName?: string
  resCode?: string
  jsonData?: string
  likeType?: string
  likeDetails?: string
  chartDataJson?: string
  searchQuesionsJson?: string
}
