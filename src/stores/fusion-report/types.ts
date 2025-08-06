/*
 * @Author: LYM
 * @Date: 2023-03-10 13:53:37
 * @LastEditors: LYM
 * @LastEditTime: 2025-07-02 14:44:28
 * @Description: 个人中心数据类型
 */

// 个人中心公共store
export interface IStorePersonalCenter {
  keywords: string
  isEditUserInfo: boolean
  userInfo: any
  dealSelectedTopic: any
  selectedTopic: Array<any>
  originDealSelectedTopic: any
  originSelectTopic: Array<any>
  listData: Array<any>
  isAddTag: boolean
  addKcZsData: Array<any>
  checkedRows: {
    [prop: string]: any[]
  }
  checkedRowKeys: {
    [prop: string]: (string | number)[]
  }
  isVip: boolean
  isExpired: boolean
  userInfoLoading: boolean
}

// 我的收藏
export interface IStorePersonalCenterCollect {
  collectedList: Array<any>
  originalCollectedList: Array<any>
  collectFolderList: Array<any>
  isUpdateCollectedList: boolean
  isCollectListLoading: boolean
  isCollectFolderLoading: boolean
  curCollectedCondition: any
}

export interface ICollectListParams {
  currentPage?: number
  pageSize?: number
  keyword?: string
  sort?: string
  sequence?: string
  folderId?: number
  userCode?: string
}

export interface ICollectFolderListParams {
  pageFlag?: number // 0不分页 1 分页
  currentPage?: number
  pageSize?: number
  folderName?: string
}

// 我的订阅
export interface IStoreAuthorSubscribe {
  authorResList: Array<any>
  getSubListSuccess: boolean
  cooperativeAuthor: any
  originalAuthorResList: Array<any>
  authorRecommendList: Array<any>
  authorDetail: any
  isAuthorDetail: boolean
  authorCitedTrendsList: Array<any>
  authorJournalTrendsList: Array<any>
  authorPublishTrendsList: Array<any>
  authorList: Array<any>
  curSubAuthorResInfo: any
  curAuthorData: any
  isRecommendAuthor: boolean
  authorListLoading: boolean
  authorResListLoading: boolean
  authorDetailLoading: boolean
  authorCooperativeLoading: boolean
  subscribeAuthorPageInfo: any
  isRefreshRecommendList: string
  isRefreshIndex: number
}

export interface IStoreOrgSubscribe {
  orgResList: Array<any>
  subscribeOrgResList: Array<any>
  orgRecommendList: Array<any>
  getSubListSuccess: boolean
  cooperativeOrg: any
  subscribeOrgList: Array<any>
  curSubOrgResInfo: any
  curOrgData: any
  isRecommendOrg: boolean
  orgDetail: any
  orgCitedTrendsList: Array<any>
  orgPublishTrendsList: Array<any>
  orgJournalTrendsList: Array<any>
  isSubscribeOrgLoading: boolean
  isSubscribeOrgListLoading: boolean
  isSubscribeOrgDetailLoading: boolean
  subscribeOrgPageInfo: any
  isRefreshRecommendList: string
  isOrgCooperativeLoading: boolean
  isRefreshIndex: number
}

export interface IStoreJournalSubscribe {
  journalList: Array<any>
  getSubListSuccess: boolean
  journalRecommendList: Array<any>
  journalDetail: any
  journalDetailLoading: boolean
  journalListLoading: boolean
  journalResListLoading: boolean
  isJournalDetail: boolean
  isRecommendJournal: boolean
  isRefreshRecommendList: string
  isRefreshIndex: number
  subscribeJournalPageInfo: any
  curJournalData: any
  curSubJournalResInfo: any
  journalResList: any
  originalJournalResList: any
  journalCatalogueList: any
  journalCatalogueLoading?: boolean
  cataloguePageInfo: any
  newJournalPeriod: string
  newThName: string
  curThName: string
  isTab: boolean
  curPeriodObj: any
  newPeriodObj: any
  curGroupInfo: any
}

export interface IStoreTopicSubscribe {
  topicResList: Array<any>
  subscribeTopicResList: Array<any>
  subscribeTopicList: Array<any>
  getSubListSuccess: boolean
  topicRecommendList: Array<any>
  curSubTopicResInfo: any
  curTopicData: any
  isRecommendTopic: boolean
  topicDetail: any
  isSubscribeTopicLoading: boolean
  isSubscribeTopicListLoading: boolean
  isSubscribeTopicDetailLoading: boolean
  subscribeTopicPageInfo: any
  isRefreshRecommendList: boolean
  relatedOrgList: Array<any>
  isSubscribeTopicOrgLoading: boolean
  relatedAuthorList: Array<any>
  isSubscribeTopicAuthorLoading: boolean
  subjectPublishTrendsList: Array<any>
  subjectJournalTrendsList: Array<any>
}

export interface IStoreHome {}

export interface IStoreWps {
  app: any
  instance: any
  selectPosition: any
  wpsToolPosition: any
  curPercentage: number
  showWpsTool: boolean
  showWpsModal: boolean
  wpsAiAction: string
  selectText: string
  wpsAction: any
  wpsAiInput: string
  wpsContentScrollTop: number
  curCatalogName: string
  isShowReferences: any
  isSelectedImg: boolean
  wpsContent: string
  isShowWenshengPicture: any
  lastSelection: any
}

export interface IStoreReport {
  curFolderId: string | number
  folderList: Array<any>
  outlineLevel: Array<any>
  createReportSuccess: boolean
  curOutLineCategory: string
  curOutLineId: number | string
  outlineDetailList: Array<any>
  outlineList: Array<any>
  outlineLoading: boolean
  selectedLiteratureList: Array<any>
  selectedFileNameList: Array<any>
  reportList: Array<any>
  dL_JSXZ_EchartsList: Array<any>
  editReportInfo: any
}

export interface IStoreKnowledge {
  curFolderId: string | number
  folderList: Array<any>
  originFolderList: Array<any>
  spaceSize: any
  fileTotal: number
  folderFileList: Array<any>
  referenceMaterials: any
  materialList: any
}

export interface IStorePanorama {
  params: any
  id: number
  infoLoading: boolean
  patentInfo: any
  patentTrendData: any
  trendLoading: boolean
  applicantLoading: boolean
  patentTypeLoading: boolean
  LifeCycleLoading: boolean
  applicantPatent: Array<any>
  patentTypeData: Array<any>
  lifeTableData: Array<any>
  smodelData: Array<any>
  smodelTableData: Array<any>
  LifeCycleData: Array<any>
  LifeCycleYears: Array<any>
  patentIpcLoading: boolean
  ipcLoading: boolean
  patentIpcData: Array<any>
  patentIpcTableData: Array<any>
  trendTableData1: Array<any>
  trendTableData: Array<any>
  patentNumberLoading: boolean
  trendChartData: any
  proposerChartData: any
  proposerLoading: boolean
  proposerTableData: Array<any>
  proposerTableData1: Array<any>
  proposerColumns: Array<any>
  inventorLoading: boolean
  inventorTableData1: Array<any>
  inventorTableData: Array<any>
  inventorCandidates: Array<any>
  inventorChartData: any
  provinceLoading: boolean
  provinceTableData1: Array<any>
  provinceTableData: Array<any>
  provinceChartData: any
  countryLoading: boolean
  countryTableData1: Array<any>
  countryTableData: Array<any>
  countryChartData: any
  decObj: any
  patentIpcConfig: Array<any>
  trendConfig: Array<any>
  proposerConfig: Array<any>
  inventorConfig: Array<any>
  provinceConfig: Array<any>
  countryConfig: Array<any>
  curConfigLoading?: any
  averagePtaLoading: boolean
  averagePtaTableData1: Array<any>
  averagePtaTableData: Array<any>
  averagePtaChartData: Array<any>
  averagePtaConfig: any
}

export interface IStoreResearch {
  yearRange: number
  topicYearRange: number

  lifeCircleData: any[]
  authorRecommendData: { data: any[]; indicator: any[] }
  orgRecommendData: { data: any[]; indicator: any[] }
  orgAchievementCompareData: {
    orgLiterature: any[]
    orgJournal: any[]
    orgConference: any[]
    orgPatent: any[]
  }
  orgAchievementExplainData: string
  orgRecommendExplainData: string
  authorRecommendExplainData: string
  authorCooperateExplainData: string
  lifeCycleExplainData: string
  topicThreadExplainData: string
  topicAnalysisExplainData: string[]
  lifeCircleLoading: boolean
  authorRecommendLoading: boolean
  scholarOrgRelationLoading: boolean
  orgRecommendLoading: boolean
  orgAchievementCompareLoading: boolean
  orgAchievementExplainLoading: boolean
  orgRecommendExplainLoading: boolean
  authorRecommendExplainLoading: boolean
  authorCooperateExplainLoading: boolean
  lifeCycleExplainLoading: boolean
  topicThreadExplainLoading: boolean
  topicAnalysisExplainLoading: boolean
  cooperateNetworkData: {
    nodes: any[]
    links: any[]
  }

  loaded: false

  topicId: number
}

export interface IStoreSubmission {
  curResInfo: any
  curMenuInfo: any
  orderFieldItems: any
  treeLoading: boolean
  resultLoading: boolean
  menuList: any[]
  resultData: any[]
  viewLoading: boolean
  viewPublishList: any[]
}

export interface IStorePay {
  payStatus: string
}
export interface IStoreAiAsk {
  curSourceType: string
  generateFullText: boolean
  stopGenerateFullText: boolean
  pauseGenerateFullText: boolean
  continueGenerateFullText: boolean
  textToChartKeywords: string
  aiTemplateType: string
  askAgainText: string
  curPollingData: Array<any>
  curAskAnswerList: Array<any>
  curAskTitleContentList: Array<any>
  curOutlineTitle: string
  curKeyword: string
  curAnswerType: string
  curTechFourthList: Array<any>
  pollingFinished: boolean
  feedBackReturnFlag: boolean
  returnFlag: boolean
  searchTopicKey: string
  proffessionalSearchWord: string
  professionalExtend: number
  patent_choose: string
  patent_roomId: any
  patent_folderId: string
  patent_roomTaskId: string
  patent_patentSearchFormula: string
  patent_technicalBranchFlag: boolean
  tech_folderId: string
  tech_patentSearchFormula: string
  reportId: number
  pmKey: string
  newBuildSearches: string
  newBuildLiteratureSearches: string
}

export interface IChartsData {
  name: string
  count: number
  code: string
}
export interface ITypeChartsData {
  temp?: Array<IChartsData>
}
export interface IChartFilterItem {
  tagId: string
  title: string
  value: string
  code: string
}
export interface IVisualTagGroup {
  code: string
  tagId: string
}
export interface IStoreVisualization {
  name: string
  typeChartsData: ITypeChartsData
  selectedOriginId: {}
  articleData: Array<IOriginalArticleData>
  selectedFileQuery: IFileNameQueryData
  chartFilterQuery: Array<IChartFilterItem>
  visualSelectedFiles: Array<string>
  topDis: number
  visualTagGroup: Array<IVisualTagGroup>
  chartsList: {}
  authorNameQuery: Array<IFileNameQueryData>
  searchParams: string
  patentSearchParams: any
  articleChartLoading: boolean
  pmKey: string
}
interface IFileNameItemData {
  logic: string
  operator: string
  uf: string
  ufName?: string
  uv: string
}
export interface IFileNameQueryData {
  logic: string
  items: Array<IFileNameItemData>
}
// 原始文献，参考文献，引用文献数据接口
export type IOriginalArticleData = {
  key: string
  title: string
  url: string
  authors: string
  org: string
  pubDate: string
}
/**
 * @description: 锚点与图表 数据接口
 * @return {*}
 */
interface IAnalysisChartsItem {
  anchor: string
  charts: string
  show: boolean
}
/**
 * @description: 资源类型对应的图表接口
 * @return {*}
 */
export interface IResourceCharts {
  all?: IAnalysisChartsItem
  word?: IAnalysisChartsItem
  topic?: IAnalysisChartsItem
  hot?: IAnalysisChartsItem
  course?: IAnalysisChartsItem
  literature?: IAnalysisChartsItem
  selectedOrigin?: IAnalysisChartsItem
  author?: IAnalysisChartsItem
  abroadAuthor?: IAnalysisChartsItem
  chinaAuthor?: IAnalysisChartsItem
  organ?: IAnalysisChartsItem
  unit?: IAnalysisChartsItem
  mainUnit?: IAnalysisChartsItem
  fund?: IAnalysisChartsItem
  journal?: IAnalysisChartsItem
  origin?: IAnalysisChartsItem
  degree?: IAnalysisChartsItem
  discipline?: IAnalysisChartsItem
  conferenceProceeding?: IAnalysisChartsItem
  newspaper?: IAnalysisChartsItem
  yearbook?: IAnalysisChartsItem
  entryType?: IAnalysisChartsItem
  region?: IAnalysisChartsItem
  yearbookLevel?: IAnalysisChartsItem
  language?: IAnalysisChartsItem
  patent?: IAnalysisChartsItem
  standard?: IAnalysisChartsItem
  province?: IAnalysisChartsItem
  highTech?: IAnalysisChartsItem
  industry?: IAnalysisChartsItem
  achievement?: IAnalysisChartsItem
  achievementStage?: IAnalysisChartsItem
  achievementLevel?: IAnalysisChartsItem
  subjectSource?: IAnalysisChartsItem
  evaluation?: IAnalysisChartsItem
  promotion?: IAnalysisChartsItem
  applicationStatus?: IAnalysisChartsItem
  intellectualProperty?: IAnalysisChartsItem
  transferScope?: IAnalysisChartsItem
  publishingName?: IAnalysisChartsItem
  chinaKeywords?: IAnalysisChartsItem
  abroadKeywords?: IAnalysisChartsItem
  mutualCitation?: IAnalysisChartsItem
  keywords?: IAnalysisChartsItem
  cooperate?: IAnalysisChartsItem
  resourceType?: IAnalysisChartsItem
}
export interface IStoreKcQa {
  qAType: string
  presetQuestionList: any
  presetQuestionAllList: any
  historyList: Array<any>
  allHistoryList: Array<any>
  singleHistoryList: Array<any>
  personKnowHistoryList: Array<any>
  personSelectedQuestion: any
  personSelectedQuestionBySingle: any
  selectedArticle: any
  selectedQuestionAll: any
  curSessionId: string
  isAllHistory: boolean
  isPersonKnowHistory: boolean
  isPersonKnowHistoryBySingle: boolean
  isHistory: boolean
  showAddModal: boolean
  delSessionId: string
  isCreateSession: boolean
  actionType: boolean
  curHelper: string
  curHelperDes: string
  curRecommendQ: string
  originFolderList: Array<any>
  folderFileList: Array<any>
  folderListLoading: boolean
  sessionListLoading: boolean
  personQaSingle: boolean
  toggleLeft: boolean
  hasPersonSession: boolean
  personSelectedFileList: Array<string>
  personSelectedList: Array<any>
  startGPT: boolean
  spaceSize: any
  folderTreeListLoading: boolean
  folderTreeList: Array<any>
  allFileId: Array<string>
  isAllModule: boolean
  fileTotal: number
  isChooseSingle: boolean
}
