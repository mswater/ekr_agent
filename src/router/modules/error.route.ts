/*
 * @Author: LYM
 * @Date: 2023-05-11 09:45:06
 * @LastEditors: Ma MengRu
 * @LastEditTime: 2024-01-11 15:18:03
 * @Description: Please set Description
 */
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/error',
    name: 'error',
    redirect: '',
    meta: {
      title: '错误页',
    },
    children: [
      {
        path: 'e404',
        name: 'e404',
        component: () => import('@/views/error-page/E404.vue'),
        meta: {
          title: '404 错误页',
        },
      },
      {
        path: 'e403',
        name: 'e403',
        component: () => import('@/views/error-page/E403.vue'),
        meta: {
          title: '403 错误页',
        },
      },
      {
        path: 'e500',
        name: 'e500',
        component: () => import('@/views/error-page/E500.vue'),
        meta: {
          title: '500 错误页',
        },
      },
    ],
  },
]

export default routes
