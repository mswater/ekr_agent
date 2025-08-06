/*
 * @Description:接口基类
 * @Author: Chen Fengtao
 * @Date: 2023-02-13 14:23:48
 * @LastEditors: liqingying
 * @LastEditTime: 2023-11-28 11:34:49
 */
import { MethodEnum } from '@/utils/http/httpEnum'
import to from 'await-to-js'
import type { AxiosRequestConfig } from 'axios'
import qs from 'qs'
import { ContentTypeEnum } from './httpEnum'
import { request } from './request'
import type { IRequestOptions } from './types'

export default class BaseAPI {
  ContentTypeEnum = ContentTypeEnum

  get(config: AxiosRequestConfig, options?: IRequestOptions) {
    return to(request({ ...config, method: MethodEnum.GET }, options)) as Promise<
      [Error, undefined] | [null, any]
    >
  }

  post(config: AxiosRequestConfig, options?: IRequestOptions) {
    const temp = formatParamsByContentType(config)
    return to(request({ ...config, method: MethodEnum.POST, data: temp }, options)) as Promise<
      [Error, undefined] | [null, any]
    >
  }

  delete(config: AxiosRequestConfig, options?: IRequestOptions) {
    return to(request({ ...config, method: MethodEnum.DELETE }, options)) as Promise<
      [Error, undefined] | [null, any]
    >
  }

  put(config: AxiosRequestConfig, options?: IRequestOptions) {
    const temp = formatParamsByContentType(config)
    return to(request({ ...config, method: MethodEnum.PUT, data: temp }, options)) as Promise<
      [Error, undefined] | [null, any]
    >
  }

  upload(config: AxiosRequestConfig) {
    const { url, baseURL, params } = config || {}
    const formData = new window.FormData()

    if (params.data) {
      Object.keys(params.data).forEach(key => {
        const value = params.data![key]
        formData.append(key, value)
      })
    }

    return this.post({
      url,
      baseURL,
      data: formData,
      headers: { 'Content-Type': ContentTypeEnum.FORM_DATA },
    })
  }

  download(url: string, params: any) {
    return this.get({ url, params, responseType: 'blob' })
  }

  initBaseUrl() {
    const { edu } = qs.parse(location.search, { ignoreQueryPrefix: true }) as any
    return edu ? import.meta.env.VITE_EDU_BASE_URL : import.meta.env.VITE_BASE_URL
  }
}

function formatParamsByContentType(config: AxiosRequestConfig) {
  if (
    config &&
    config?.headers &&
    config?.headers['Content-Type'] &&
    config.headers['Content-Type'].indexOf(ContentTypeEnum.FORM_URLENCODED) === -1
  ) {
    return config.data
  } else {
    return qs.stringify(config.data)
  }
}
