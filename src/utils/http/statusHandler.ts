/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2023-05-18 16:36:01
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-11-21 09:06:06
 */
import { loginStatusCookieKey } from '@/config'
import { gAlertWarning } from '@/plugins/naiveALert'
import { useLoginStore } from '@/stores/login'
import pinia from '@/stores/store'
import { encrypt } from '@/utils/smCrypto'
import type { AxiosResponse } from 'axios'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import Cookies from 'js-cookie'
import qs from 'qs'
import { initRedirectUrl } from '..'
import { MethodEnum } from './httpEnum'

dayjs.extend(utc)

let linId: string | undefined = ''
let loginFlag: boolean = false
let retryNeedLoginRequests: any[] = []

const baseURL = import.meta.env.VITE_USER_BASE_URL

export const loginStatusExpiresHandler = (
  response: AxiosResponse,
  request: Function,
  service: Function
) => {
  linId =
    loginStatusCookieKey === 'LID'
      ? (Cookies.get(loginStatusCookieKey) as string)
      : (qs.parse(Cookies.get(loginStatusCookieKey))?.LinID as string)
  if (!loginFlag) {
    loginFlag = true
    if (linId) {
      request({
        url: '/login',
        baseURL,
        data: {
          username: linId,
          password: encrypt(''),
        },
        method: MethodEnum.POST,
      })
        .then(async (data: any) => {
          if (data.code === 200) {
            const loginStore = useLoginStore(pinia)

            loginStore.updateLoginStatus() // 更新登录状态
            await loginStore.getUserInfo() // 获取用户信息

            retryNeedLoginRequests.forEach(cb => cb())
            retryNeedLoginRequests = []

            loginFlag = false
          } else {
            loginFlag = false
            // 跳转到登录页
            window.location.href = initRedirectUrl()
          }
        })
        .catch(() => {
          removeCookies()
          loginFlag = false
        })
    } else {
      // 系统登录和cnki登录均失效, 清除Cookie 跳转到登录页
      removeCookies()

      // 当前页面登录过期标识
      sessionStorage.setItem('isExpired', 'true')

      gAlertWarning({
        title: '提示',
        content: '登录状态过期，请重新登录',
        positiveText: '确 认',
        negativeText: '',
        closable: false,
        onPositiveClick: function (e: any) {
          // 跳转到登录页
          window.location.href = initRedirectUrl()
          e.stopPropagation()
        },
        onNegativeClick: function () {},
      })
    }
  }
  return new Promise(resolve => {
    retryNeedLoginRequests.push(() => {
      resolve(service(response.config))
    })
  })
}

export const removeCookies = () => {
  let expires = Cookies.get('c_m_expire')
  expires = dayjs(decodeURIComponent(expires)).utc() // .format('YYYY-MM-DDTHH:mm:ss.SSS') + 'Z'
  const option = {
    expires: expires,
    path: '/',
    domain: 'cnki.net',
    secure: false,
  }
  Cookies.remove('Ecp_LoginStuts', option)
  Cookies.remove('c_m_expire', option)
  Cookies.remove('LID', option)
  Cookies.remove('SESSION')
  Cookies.remove('c_m_LinID', option)
  // Cookies.remove('EKR_USERNAME', option)
}

export function checkResponseHttpStatus(status: number, msg: string): void {
  const $message = window['$message']
  switch (status) {
    case 400:
      $message.error(msg)
      break
    case 403:
      $message.error('用户得到授权，但是访问是被禁止的!')
      break
    // 404请求不存在
    case 404:
      $message.error('网络请求错误，未找到该资源!')
      break
    case 405:
      $message.error('网络请求错误，请求方法未允许!')
      break
    case 408:
      $message.error('网络请求超时')
      break
    case 500:
      // $message.error('服务器错误,请联系管理员!')
      break
    case 501:
      $message.error('网络未实现')
      break
    case 502:
      $message.error('网络错误')
      break
    case 503:
      $message.error('服务不可用，服务器暂时过载或维护!')
      break
    case 504:
      $message.error('网络超时')
      break
    case 505:
      $message.error('http版本不支持该请求!')
      break
    default:
      $message.error(msg)
  }
}
