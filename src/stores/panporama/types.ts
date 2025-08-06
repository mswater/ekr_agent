/*
 * @Description:
 * @Author: Ma MengRu
 * @Date: 2024-03-18 16:23:07
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-06 09:20:51
 */
export interface IStorePanorama {
  isSetLoading: boolean
  chartConfig: any
}

export interface IStoreVisual {
  id: number
  params: any
  curTitle: string
  overView: any
  curReportInfo: {}
  patentInfo: any
  patentLoading: boolean
  isShowMap: boolean
  coreTecData: any
  curRange: number
  detailLoading: boolean
  infoLoading: boolean
}
