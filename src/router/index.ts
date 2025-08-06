/*
 * @Description: 路由文件
 * @Author: Chen Fengtao
 * @Date: 2023-02-22 15:47:56
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-05 15:43:43
 */
import type { App } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { initRouterGuard } from './router-guard'

const modules = import.meta.glob('./modules/**/*.ts', { eager: true, import: 'default' })

const moduleRoutes: RouteRecordRaw[] = []

Object.keys(modules).forEach(key => {
  const mod: any = modules[key] || {}
  const modList = Array.isArray(mod) ? [...mod] : [mod]
  moduleRoutes.push(...modList)
})

// 动态加载路由 TODO
export const asyncRoutes = [...moduleRoutes]

const constantRoutes = [
  {
    path: '/',
    redirect: '/agent',
    name: 'root',
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('@/views/login/index.vue'),
      },

      {
        path: '/:catchAll(.*)*',
        name: 'NotFound',
        component: () => import('@/views/error-page/E404.vue'),
        meta: { title: '找不到页面' },
      },
    ],
  },
]

// 开发环境下加载图标页面等开发路由
if (process.env.NODE_ENV === 'development') {
  constantRoutes.push({
    path: '/dev',
    name: 'dev',
    redirect: '/icons',
    children: [
      {
        path: 'icons',
        name: 'icons',
        // @ts-ignore
        component: () => import('@/views/development-view/icons.vue'),
      },
    ],
  })
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...constantRoutes, ...asyncRoutes],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return {
        top: 0,
        behavior: 'smooth',
      }
    }
  },
})

export function setupRouter(app: App) {
  app.use(router)
  // 初始化路由守卫
  initRouterGuard(router)
}

export default router
