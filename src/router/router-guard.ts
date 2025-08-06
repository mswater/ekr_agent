/*
 * @Description: 路由守卫
 * @Author: Chen Fengtao
 * @Date: 2023-02-25 16:29:53
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-06-11 14:46:46
 */
import { useLoginStore } from '@/stores/login'
import type { Router } from 'vue-router'

function initRouterGuard(router: Router) {
  router.beforeEach(async (to: any, from: any, next: any) => {
    const Loading = window['$loading'] || null
    Loading && Loading.start()
    // 未登录
    if (to.meta.title) {
      const title = to.meta.title || ''
      document.title = title + '-AI PAT+'
    }

    // 清空登录过期标识
    sessionStorage.removeItem('isExpired')

    // 检查from路由是否有edu查询参数-专利高校版
    if (from.query.edu) {
      // 如果to路由没有edu参数，则添加
      if (!to.query.edu) {
        next({
          ...to,
          query: {
            ...to.query,
            edu: from.query.edu,
          },
        })
        return
      }
    }

    const loginStore = useLoginStore()
    loginStore.updateLoginStatus()
    loginStore.updateUserType()
    if (to.matched.some((record: any) => record.meta.requireAuth)) {
      // 判断权限, 如果登录了且权限列表为空, 则获取权限列表
      if (loginStore.isLogin && loginStore.rightList?.length === 0) {
        try {
          await loginStore.getUserRightInfo()
        } catch (error) {
          next({
            path: '/login',
            query: { redirect: from.path === '/login' ? '/' : to.fullPath },
          })
        }
      }

      if (!loginStore.isLogin) {
        next({
          path: '/login',
          query: { redirect: from.path === '/login' ? '/' : to.fullPath },
        })
      } else if (
        (to.meta.authList && loginStore.checkPermission(to.meta.authList)) ||
        !to.meta.authList
      ) {
        next()
      } else {
        next({ path: '/error/e403' })
      }
      // else {
      // const requiredVersions = to.meta.version;
      // if (requiredVersions && !requiredVersions.includes(userVersion)) {
      //   next('/'); // 或者一个无权限访问的提示页
      // } else {
      // next()
      // }
      // }
    } else {
      next()
    }

    // 个人中心页面
    /* if (to.path.indexOf('/personal-center') > -1) {
      const { checkLoginPermission } = usePermission()
      if (
        !checkLoginPermission({
          type: 'unLoginAlert',
        }) &&
        loginStore.userType !== 'personal'
      ) {
        next(from)
      } else {
        next()
      }
    } else {
      if (to.path.indexOf('/login') > -1 && !to.query?.redirect) {
        next({
          path: to.path,
          query: {
            redirect: from.fullPath,
          },
        })
      } else {
        next()
      }
    } */
  })

  router.afterEach(() => {
    const Loading = window['$loading'] || null
    Loading && Loading.finish()
  })
}

export { initRouterGuard }
