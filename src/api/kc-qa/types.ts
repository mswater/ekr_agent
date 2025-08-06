/*
 * @Author: LYM
 * @Date: 2023-09-04 19:18:51
 * @LastEditors: liqingying
 * @LastEditTime: 2024-12-14 16:28:33
 * @Description: Please set Description
 */
export interface ISaveHistoryQuestion {
  category: string
  question: string
  fileName?: string
  resCode?: string
  sessionId?: string
  jsonData?: string
  chartDataJson?: string
  searchQuesionsJson?: string
}

export interface IGetHistoryRecode {
  currentPage?: number
  pageSize?: number
  fileName?: string
  sort?: number
  sequence?: number
  category?: string
}

export interface IGetSearchRes {
  currentPage?: number
  pageSize?: number
  fileName?: string
  sort?: number
  sequence?: number
  uv?: string
}

export interface IGetArticleAQList {
  currentPage?: number
  pageSize?: number
  fileName?: string
  sort?: number
  sequence?: number
  category?: string
  question?: string
  sessionId?: string
}

export interface ISaveArticleAQList {
  fileName?: string
  resCode?: string
  resourceType?: string
  questionAnswerList: any
  category: string
}

export interface IFolderFileParams {
  currentPage?: number
  pageSize?: number
  folderId?: number
  noFlag?: number
  keyword?: string
}
