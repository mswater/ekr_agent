/*
 * @Author: LYM
 * @Date: 2024-03-26 14:45:09
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-22 17:23:56
 * @Description: Please set Description
 */

//
export interface IAddMessageParams {
  messageText: string
  agentType: string
}
//
export interface ISearchMessageListParams {
  question?: string
}

export interface IGetListReportParams {
  currentPage?: number
  pageSize?: number
  sequence?: string
  source?: string
  sort?: string
  title?: string
  category?: string
}

export interface IEditAllReportParams {
  reportId: number
  title: string
}
