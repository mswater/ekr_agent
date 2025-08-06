/*
 * @Description: 封装axios
 * @Author: Chen Fengtao
 * @Date: 2021-02-20 10:12:04
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-01-10 16:07:17
 */
import { gMessageError } from '@/plugins/naiveMessage'
import { useLoginStore } from '@/stores/login'
import type { AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios from 'axios'
// import { initRedirectUrl } from '..'
import { ContentTypeEnum } from './httpEnum'
import {
  checkResponseHttpStatus,
  loginStatusExpiresHandler /* removeCookies */,
} from './statusHandler'
import type { IRequestOptions, IResult } from './types'

const baseURL = import.meta.env.VITE_USER_BASE_URL

const CancelToken = axios.CancelToken
const queue: any = [] // 请求队列
let isRefreshing: boolean = false
let retryRequests: any[] = []

const service = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 10 * 60 * 1000,
  headers: {
    'Content-Type': ContentTypeEnum.FORM_URLENCODED,
  },
})

// 取消重复请求
const removeRepeatRequest = (config: AxiosRequestConfig) => {
  for (const key in queue) {
    const index = +key
    const item = queue[key]

    if (
      item.url === config.url &&
      item.method === config.method &&
      JSON.stringify(item.params) === JSON.stringify(config.params) &&
      JSON.stringify(item.data) === JSON.stringify(config.data)
    ) {
      // 执行取消操作
      item.cancel('操作太频繁，请稍后再试')
      queue.splice(index, 1)
    }
  }
}

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    removeRepeatRequest(config)

    config.cancelToken = new CancelToken(c => {
      queue.push({
        url: config.url,
        method: config.method,
        params: config.params,
        data: config.data,
        cancel: c,
      })
    })
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse): any => {
    const res = response.data || {}
    removeRepeatRequest(response.config)

    switch (res.code) {
      case 206:
        // 旧密码不正确
        break
      case 401:
        // 业务系统未登录，调用login接口登录
        // if (res.message === '非法登录' || res.message === '未登录') {
        return loginStatusExpiresHandler(response, request, service)
        // 跳转到登录页
        // removeCookies()
        // window.location.href = `${location.origin}${import.meta.env.VITE_PUBLIC_PATH}login`
        // }
        return
      case 402:
        // 登录失败
        /* gMessageWarning({
          content: res.msg || '登录失败，请联系管理员',
        }) */
        // 跳转到登录页
        // removeCookies()
        // window.location.href = initRedirectUrl()

        break
      case 403:
        // 无权限，跳转到无权限页面
        // gMessageWarning({
        //   content: res.msg || '权限不足',
        // })
        break
      case 404:
        // 获取csrfToken，重新释放请求
        if (
          res.msg === '丢失服务器端颁发的CSRFTOKEN' ||
          res.msg === '请求中请携带颁发的CSRFTOKEN'
        ) {
          if (!isRefreshing) {
            isRefreshing = true
            // 请求token
            request({ url: '/csrfToken', baseURL }).then((data: any) => {
              if (data.code === 200) {
                // 遍历缓存队列 发起请求 传入最新token
                retryRequests.forEach(cb => cb())
                // 重试完清空这个队列
                retryRequests = []
              }
            })
          }
          return new Promise(resolve => {
            // 将resolve放进队列，用一个函数形式来保存，等token刷新后调用执行
            retryRequests.push(() => {
              resolve(service(response.config))
            })
          })
        }
        break
      case 1002:
        // 后端错误提示
        /* gMessageError({
          content: res.msg,
        }) */
        break
      case 1003:
        // 后端错误提示
        gMessageError({
          content: res.msg,
        })

        break
      case 11003:
        {
          // 访问太频繁，账号被锁定!
          gMessageError({
            content: res.msg || '访问太频繁，账号被锁定!',
          })

          const loginStore = useLoginStore()
          loginStore.lockUser(true)
        }
        return
      case 500:
        // 服务器错误
        /* gMessageError({
          content: '服务器错误，请联系管理员',
        }) */
        return
    }

    return Promise.resolve(response)
  },
  error => {
    const { code, message } = error
    if (code === 'ECONNABORTED' && message.indexOf('timeout') !== -1) {
      window.$message.error('接口请求超时，请刷新页面重试!')
      return
    }
    const err = JSON.stringify(error)
    if (err && err.includes('Network Error')) {
      window.$message.error('网络异常，请检查您的网络连接是否正常!')
      return
    }

    // http 状态码提示信息处理
    const isCancel = axios.isCancel(error)
    if (!isCancel) {
      checkResponseHttpStatus(error.response && error.response.status, message)
    }
    return Promise.reject(error)
  }
)

export default service

export function request(config: AxiosRequestConfig, options?: IRequestOptions) {
  return new Promise((resolve, reject) => {
    service(config)
      .then((response: AxiosResponse<IResult>) => {
        // 返回原始数据 包含http信息
        if (options?.isReturnNativeResponse) {
          resolve(response)
        }
        // 返回的接口信息
        const msg = response.data.msg
        // 是否显示成功信息
        if (options?.isShowSuccessMessage) {
          window.$message.success(options.successMessageText || msg || '操作成功')
        }
        if (options?.isShowErrorMessage) {
          window.$message.error(options.errorMessageText || msg || '操作失败')
        }
        resolve(response.data)
      })
      .catch(error => {
        reject(error)
      })
  })
}
