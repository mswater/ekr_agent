/*
 * @Description: 登录store
 * @Author: Chen Fengtao
 * @Date: 2023-03-21 11:27:22
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-03 16:15:54
 */

import loginApi from '@/api/login'
import type { ICaptcha, ILoginParams } from '@/api/login/types'
import { loginStatusCookieKey } from '@/config'
import { getStorage, removeStorage, setStorage } from '@/utils'
import { removeCookies } from '@/utils/http/statusHandler'
import { encrypt } from '@/utils/smCrypto'
import Cookies from 'js-cookie'
import { defineStore } from 'pinia'
import type { IStoreLogin } from './types'

const loginStatus = Cookies.get(loginStatusCookieKey)

export const useLoginStore = defineStore('login-pta', {
  state: (): IStoreLogin => ({
    token: '', // token
    name: getStorage('USERNAME'), // 用户名
    userCode: getStorage('USERCODE'), // 账号
    avatar: '', // 头像
    roles: [], // 角色列表
    csrfToken: '', // csrfToken
    menuRights: [], // 菜单权限
    originMenuRights: [], // 原始菜单权限
    functionalRights: [], // 功能权限
    captchaImg: '', // 验证码
    md5: '', // md5
    time: '', // time
    isLogin: !!(loginStatus && loginStatus.length > 0), // 是否登录
    showLoginDialog: false, // 显示登录弹框
    unitName: '', // 单位名称

    // ---------- cnki登录
    userInfo: null,
    userType: null,
    isLockUser: false, // 锁定用户
    rightList: [] as Array<string>, // 用户权限列表
    rightCodeList: [] as Array<string>, // 用户权限码列表
    rightNameList: [] as Array<string>, // 用户权限名称列表
    isKcPermission: false, // 是否拥有科创的权限
  }),
  persist: [
    {
      paths: [
        'isLogin',
        'userInfo',
        'rightList',
        'rightNameList',
        'rightCodeList',
        'isKcPermission',
        'unitName',
      ],
      storage: localStorage,
    },
  ],
  getters: {},
  actions: {
    /**
     * 登录方法
     * @param params {ILoginParams} 登录form参数
     * @returns
     */
    async handleLogin(params: ILoginParams) {
      const [error, data] = await loginApi.getCsrfToken()
      if (error) return
      const { code, csrf } = data as any
      if (code === 200) {
        this.csrfToken = csrf ?? ''
      }
      return loginApi
        .login({
          ...params,
          _csrf: this.csrfToken,
        })
        .then(async ([error, res]) => {
          if (error) return
          const { data, headers } = res
          setStorage('AUTH_TOKEN', headers['x-auth-token'])
          this.isLogin = !!getStorage('AUTH_TOKEN')
          if (data.code === 200) {
            await this.getUserInfo()
            this.csrfToken = data.csrf
            setStorage('CSRF-TOKEN', data.csrf)
            this.showLoginDialog = false
          }
        })
    },

    /**
     * 集成cnki登录，调用系统自身登录
     * @param params {ICnkiLoginParams} 参数
     * @returns
     */
    loginCnki(username: string, successCallback?: Function) {
      return loginApi
        .loginCnki({
          username: username,
          password: encrypt(''),
        })
        .then(([error, res]) => {
          this.loginCnkiSuccess([error, res], successCallback)
        })
        .catch(() => {
          // 系统登录接口错误处理，登出单点登录
          removeCookies()
          if (this.isLogin) {
            // 跳转到登录页
            // window.open(location.origin + '/login', '_self')
          }
        })
    },
    async loginCnkiSuccess(
      [error, res]: [Error, undefined] | [null, any],
      successCallback?: Function
    ) {
      // 系统登录成功
      if (!error && res && res.code === 200) {
        // 设置用户信息
        this.updateLoginStatus() // 更新登录状态

        await this.getUserInfo()

        successCallback && successCallback()
      } else {
        if (res.code !== 200 || error) {
          removeCookies()
          return
        }
        // 系统登录出错，跳转到登录页
        if (res.code === 402) {
          // window.open(location.origin + '/login', '_self')
        }
      }
    },

    /**
     * 获取验证码
     * @param params {ICaptcha}
     * @returns
     */
    async getCaptcha(params: ICaptcha) {
      const [error, res] = await loginApi.getCaptcha(params)
      if (error) return error
      const { image, md5, time } = res.data
      this.captchaImg = image
      this.md5 = md5
      this.time = time
    },
    /**
     * 获取csrfToken
     */
    async getCsrfToken() {
      const [error, res] = await loginApi.getCsrfToken()
      if (error) return error
      this.csrfToken = res.csrf ?? ''

      const loginStatus = Cookies.get(loginStatusCookieKey)
      this.isLogin = !!(loginStatus && loginStatus.length > 0) // 获取登录状态
    },
    /**
     * 退出登录
     * @returns
     */
    logout(callback?: Function) {
      return loginApi.logout().then(([error, { code }]) => {
        if (!error && code === 200) {
          removeStorage('USERCODE')
          removeStorage('USERNAME')
          this.$reset() // 重置loginStore
          callback && callback()
        }
      })
    },

    setFunctionalRights(payload: string[]) {
      this.functionalRights = payload
    },

    /**
     * 获取用户信息
     * @returns Promise
     */
    async getUserInfo() {
      return loginApi.getUserInfo({ subSys: '' }).then(([error, { code, data }]) => {
        if (code === 200) {
          const { username, roleCode, menu, func, image, usercode, unitName } = data
          this.name = username
          this.unitName = unitName
          this.userCode = usercode
          this.avatar = image
          this.roles = [roleCode]
          this.menuRights = menu
          this.functionalRights = func
          usercode && setStorage('USERNAME', username ?? usercode)
          usercode && setStorage('USERCODE', usercode)
          this.getKcUserInfo()
        } else {
          return error
        }

        return { code }
      })
    },

    /**
     * 获取科创用户信息
     *
     * @returns {Promise<void>} 无返回值
     */
    async getKcUserInfo() {
      const [error, res] = await loginApi.getKcUserInfo({ subSys: '' })
      if (error) return
      this.isKcPermission = !(res.code === 204)
    },

    // 设置登录状态
    updateLoginStatus() {
      const loginStatus = !!Cookies.get(loginStatusCookieKey)
      this.isLogin = loginStatus
      const loginInfo = JSON.parse(Cookies.get('Ecp_LoginStuts') ?? '{}')

      if (!this.isLogin) {
        removeCookies()
        this.menuRights = []
        this.userInfo = null
      }

      if (loginInfo && loginInfo.UserName) {
        Cookies.set('PAT_USERNAME', loginInfo.UserName, {
          domain: '.cnki.net',
        })
      }
    },

    updateUserType() {
      try {
        const loginInfo = JSON.parse(Cookies.get('Ecp_LoginStuts') ?? '{}')
        if (loginInfo) {
          const { UserType, BUserType } = loginInfo
          // 机构用户
          if (UserType === 'bk' && BUserType === '') {
            this.userType = 'org'
          } else if (UserType === 'jf' && BUserType === '') {
            // 个人账号
            this.userType = 'personal'
          }
        } else {
          this.userType = null
        }
      } catch (error) {
        this.userType = null
        console.log(error)
      }
    },

    // 触发cnki登录
    async triggerCnkiLogin(
      data: { username: string; password: string },
      successCallback: Function
    ) {
      // 在登录组件加载完成后，拿到用户名密码后，将用户名密码写入到dom，然后调用登录接口
      if (document.getElementById('Ecp_TextBoxUserName')) {
        nextTick(() => {
          const el: any = document.getElementById('Ecp_TextBoxUserName')
          el.value = data.username
          const passwordEl: any = document.getElementById('Ecp_TextBoxPwd')
          passwordEl.value = data.password

          document.getElementById('Ecp_Button1')?.click()
          setTimeout(() => {
            successCallback()
          }, 1000)
        })
      }
    },

    async accountLogin(
      data: { username: string; password: string },
      loginType: string,
      successCallback: Function
    ) {
      // 获取csrfToken
      const [error, res] = await loginApi.getCsrfToken()
      if (error) return
      const { code, csrf } = res as any
      if (code === 200) {
        this.csrfToken = csrf ?? ''
      }
      return loginApi
        .accountLogin({
          username: data.username,
          password: data.password,
          autoLogin: true,
          loginType: loginType,
        })
        .then(async ([error, res]) => {
          if (!error && res.code === 200) {
            this.setRightInfo(res.data)

            this.updateLoginStatus() // 更新登录状态
            await this.getUserInfo()

            successCallback(true)
          } else {
            successCallback(false, res.msg)
          }
        })
        .catch(() => {
          successCallback(false)
        })
    },
    /**
     * 锁定或解锁用户
     *
     * @param isLock 是否锁定用户，true 为锁定，false 为解锁
     */
    lockUser(isLock: boolean) {
      this.isLockUser = isLock
    },

    // 检验权限
    checkPermission(auth: string[]): boolean {
      if (!auth) return true
      return auth.some((item: string) => {
        return this.rightList?.includes(item)
      })
    },

    // 获取用户权限列表
    async getUserRightInfo() {
      const [error, res] = await loginApi.getUserRightInfo()
      if (!error && res.code === 200) {
        this.setRightInfo(res.data)
      }
    },
    setRightInfo(data: any) {
      this.rightList = data.right ?? []

      // 处理rightName
      this.rightNameList = [] // 初始化为数组，以存储所有rightName
      this.rightCodeList = [] // 初始化为数组，以存储所有rightCode
      const rightInfo = data.rightInfo ?? {}
      for (const item in rightInfo) {
        this.rightNameList.push(rightInfo[item])
        this.rightCodeList.push(item)
      }

      this.rightCodeList =
        this.rightCodeList?.length === 0 ? data?.rightCode?.split(',') : this.rightCodeList
    },
    clearRightInfo() {
      this.rightList = []
      this.rightNameList = []
      this.rightCodeList = []
    },

    // IP自动登录
    async autoLogin() {
      this.accountLogin({ username: '', password: '' }, 'IPLogin', () => {})
    },
  },
})
