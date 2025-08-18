/*
 * @Author: LYM
 * @Date: 2023-05-11 09:45:06
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 14:50:56
 * @Description: Please set Description
 */
import type { RouteRecordRaw } from 'vue-router'
import { LeftMenuAgentLayout } from '../constant'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/agent',
    name: 'agent',
    redirect: '/agent/qa',
    component: LeftMenuAgentLayout,
    meta: {
      title: '专利智能体',
    },
    children: [
      {
        path: 'qa',
        name: 'agent-qa',
        component: () => import('@/views/agent/index.vue'),
        meta: {
          title: '专利智能体',
        },
      },
      {
        path: 'qaOnly',
        name: 'agent-qa-only',
        component: () => import('@/views/agent/QaOnly.vue'),
        meta: {
          title: '智能问答',
        },
      },
      {
        path: 'competition',
        name: 'competition',
        component: () => import('@/views/agent/competition/index.vue'),
        meta: {
          title: '竞争分析',
        },
      },
      {
        path: 'technicalTracking',
        name: 'technical-tracking',
        component: () => import('@/views/agent/technical-tracking/index.vue'),
        meta: {
          title: '技术追踪',
        },
      },
      /* {
        path: 'intelligence',
        name: 'agent-intelligence',
        component: () => import('@/views/agent/intelligence-acquisition/index.vue'),
        meta: {
          title: '情报获取',
        },
      }, */
      {
        path: 'company',
        name: 'agent-company',
        component: () => import('@/views/agent/company/index.vue'),
        meta: {
          title: '公司分析',
        },
      },
      {
        path: 'region',
        name: 'agent-region',
        component: () => import('@/views/agent/region/index.vue'),
        meta: {
          title: '区域分析',
        },
      },
      {
        path: 'universities',
        name: 'universities-region',
        component: () => import('@/views/agent/universities/index.vue'),
        meta: {
          title: '高校分析',
        },
      },
      {
        path: 'course',
        name: 'course-region',
        component: () => import('@/views/agent/course/index.vue'),
        meta: {
          title: '学科分析',
        },
      },
      {
        path: 'find-agent',
        name: 'find-agent',
        component: () => import('@/views/agent/FindAgent.vue'),
        meta: {
          title: '智能体中心',
        },
      },
      {
        path: 'feedback',
        name: 'feedback',
        component: () => import('@/views/agent/Feedback.vue'),
        meta: {
          title: '用户反馈',
        },
      },
    ],
  },
]

export default routes
