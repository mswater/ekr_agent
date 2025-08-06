/*
 * @Description: 登录api
 * @Author: Chen Fengtao
 * @Date: 2023-03-23 10:58:13
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-03-30 20:11:17
 */
import BaseAPI from '@/utils/http/BaseAPI'
import type { ICaptcha, ICnkiLoginParams, ILoginParams, IUserInfo } from './types'

const baseURL = import.meta.env.VITE_USER_BASE_URL
const _baseURL = import.meta.env.VITE_BASE_URL
const _kcBaseURL = import.meta.env.VITE_KC_USER_BASE_URL

class LoginApi extends BaseAPI {
  headers = {
    'Content-Type': this.ContentTypeEnum.JSON,
  }

  // 登录
  login(params: ILoginParams) {
    return this.post({ url: '/login', baseURL, params }, { isReturnNativeResponse: true })
  }
  loginCnki(data: ICnkiLoginParams) {
    return this.post({ url: '/login', baseURL, data })
  }
  // 退出登录
  logout() {
    return this.get({ url: '/account/logout', baseURL })
  }
  // 获取用户信息
  getUserInfo(data?: IUserInfo) {
    return this.post({ url: '/account/getUserInfo', baseURL, data })
  }
  // 获取验证码
  getCaptcha(params: ICaptcha) {
    return this.get({ url: '/account/captcha', baseURL, params })
  }
  // 获取csrfToken
  getCsrfToken() {
    return this.get({ url: '/csrfToken', baseURL })
  }

  // 知网登录接口
  accountLogin(data: {
    username: string
    password: string
    autoLogin: boolean
    loginType: string
  }) {
    return this.post({ url: '/account/login', baseURL, data, headers: this.headers })
  }

  // 获取校验码
  getCaptchaCode(data: { captchaType: string; clientUid?: string }) {
    return this.post({ url: '/ekrcaptcha/get', baseURL: _baseURL, data, headers: this.headers })
  }

  // 核对验证码接口详情
  checkCaptcha(data: { captchaType: string; pointJson: string; token: string }) {
    return this.post({ url: '/ekrcaptcha/check', baseURL: _baseURL, data, headers: this.headers })
  }

  // 二次校验
  // verifyCaptcha(params: { captchaVerification: string }) {
  //   return this.get({ url: '/ekrcaptcha/verify', baseURL: _baseURL, params })
  // }
  verifyCaptcha(data: { captchaVerification: string }) {
    return this.post({ url: '/ekrcaptcha/verify', baseURL: _baseURL, data, headers: this.headers })
  }

  // 登录心跳检测
  checkLoin(data: {}) {
    return this.post({
      url: '/ptasearch/checkSession',
      baseURL: _baseURL,
      data,
      headers: this.headers,
    })
  }

  // 获取用户权限列表
  getUserRightInfo() {
    return this.post({ url: '/getUserRightInfo', baseURL, data: {}, headers: this.headers })
  }

  // 获取科创用户信息
  getKcUserInfo(params: { subSys: string }) {
    return this.get({
      url: '/account/getUserInfo',
      baseURL: _kcBaseURL,
      params,
    })
  }
}

export default new LoginApi()
