/*
 * @Description: 接入cnki登
 * @Author: Chen Fengtao
 * @Date: 2023-03-28 16:15:45
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-06-17 19:23:30
 */
import LoginApi from '@/api/login'
import { loginStatusCookieKey } from '@/config'
import router from '@/router'
import { useLoginStore } from '@/stores/login'
// import { isFirefox } from '@/utils'
import Cookies from 'js-cookie'

const loginUrl = import.meta.env.VITE_LOGIN_URL
const platform = import.meta.env.VITE_PLATFORM

export interface IJsAttr {
  src: string
  returnurl: string
  platform: string
}

export const appendScript = (attrs: IJsAttr, callback: any) => {
  const { src, returnurl, platform } = attrs
  const oHead = document.getElementsByTagName('body').item(0)
  const oScript = document.createElement('script')
  oScript.type = 'text/javascript'
  oScript.id = 'toploginstruct'
  oScript.src = src
  oScript.onload = callback
  // ts-nocheck
  oScript.setAttribute(
    'data',
    `style=1&returnurl=${returnurl}&platform=${platform}&placeid=cnkiLogin&isAutoIpLogin=0`
  )
  oHead?.appendChild(oScript)
}

export const initHeaderLogin = () => {
  appendScript(
    {
      src: `${loginUrl}/scripts/top.js`,
      returnurl: encodeURIComponent('https://kjqy.cnki.net/home'),
      platform: platform,
    },
    () => {
      // if (isFirefox()) return // #120787
      // @ts-ignore
      window.CreateArgDic()
      // @ts-ignore
      let nojquery = window.GetParams('nojquery')
      // @ts-ignore
      if (window.isNull(nojquery)) {
        nojquery = '0'
      }
      if (nojquery !== '1') {
        // @ts-ignore
        window.AppendJs(
          // @ts-ignore
          window.Ecp_staticSourceLocal + 'scripts/jquery-1.11.3.min.js',
          // @ts-ignore
          window.InitPage
        )
      } else {
        // @ts-ignore
        window.InitPage()
      }
    }
  )
}

// 登录成功回调
window.LoginSucess = async (params: any) => {
  const loginStore = useLoginStore()
  // cnki登录成功后重置本地的登录状态
  loginStore.$reset()

  const { Uid } = params
  // 同步登录状态
  if (
    (!loginStore.isLogin && Uid) ||
    (loginStore.isLogin && params.UserName !== loginStore.userInfo?.UserName)
  ) {
    loginStore.loginCnki(Uid)

    // 设置用户信息
    loginStore.$patch(state => {
      state.userInfo = params
      /* if (state.userInfo) {
        Cookies.set('EKR_USERNAME', state.userInfo.UserName || '')
      } */
      const loginStatus = Cookies.get(loginStatusCookieKey)
      state.isLogin = !!(loginStatus && loginStatus.length > 0) // 获取登录状态
    })
  }
}

// 退出登录回调
window.Ecp_LogoutOptr = async () => {
  const loginStore = useLoginStore()

  const loginStatus = Cookies.get(loginStatusCookieKey)
  // 表示cnki登出成功，清除登录状态
  loginStore.$patch(state => {
    state.userInfo = null
    state.isLogin = !!(loginStatus && loginStatus.length > 0) // 获取登录状态
    // Cookies.remove('EKR_USERNAME')
  })

  // 如果当前页面是个人中心，跳转到首页
  if (window.location.pathname.indexOf('/personal-center') > -1) {
    router.replace('/')
  }

  // 调用系统退出接口
  const [error, data] = await LoginApi.logout()

  if (data && !error) {
    // 调用系统登出接口成功
  }
}

// 登录头加载完成
window.LayInitComplete = () => {
  const loginStore = useLoginStore()
  // 更新登录状态
  loginStore.updateLoginStatus()
}
