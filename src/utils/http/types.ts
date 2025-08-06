/*
 * @Description: 接口相关类型
 * @Author: Chen Fengtao
 * @Date: 2023-02-13 14:59:19
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2023-02-17 11:10:11
 */
export interface IUploadFileParams {
  // 其他参数
  data?: Recordable
  // 文件参数接口字段名
  name?: string
  // 文件
  file: File | Blob
  // 文件名称
  filename?: string
  [key: string]: any
}

/**
 * @description: 自定义参数接口
 */
export interface IRequestOptions {
  // 是否返回原始数据
  isReturnNativeResponse?: boolean
  // 是否显示成功提示信息
  isShowSuccessMessage?: boolean
  // 成功信息内容
  successMessageText?: string
  // 是否显示失败提示信息
  isShowErrorMessage?: boolean
  // 错误提示信息内容
  errorMessageText?: string
}

/**
 * @description 接口返回值接口
 */
export interface IResult<T = any> {
  code: number
  msg: string
  data?: T
}
