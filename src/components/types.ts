/*
 * @Author: LYM
 * @Date: 2023-03-10 13:36:40
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-04-10 09:56:59
 * @Description: Please set Description
 */

/**
 * @description 分页信息类型
 */
export interface IPageInfoProps {
  page: number
  pageSize: number
  pageCount: number
  total: number
}
export interface IPageInfo {
  page: number
  pageSize: number
}
/**
 * 排序组件类型
 */
export interface IOrderItem {
  code: string
  name: string
  isDefault: boolean
  options: string
  defaultOption: string | null
}

export interface IOrderResult {
  orderField: string
  orderWay: string
}

export enum SortType {
  ASC = 'ASC',
  DESC = 'DESC',
}
