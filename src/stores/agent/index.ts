/*
 * @Author: LYM
 * @Date: 2024-07-31 14:54:07
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 14:55:48
 * @Description: agent store
 */

import KcQaApi from '@/api/kc-qa/KcQaApi'
import AgentApi from '@/api/agent/AgentApi'
import { usePermission } from '@/hooks/usePermission'
import { gMessageError, gMessageSuccess } from '@/plugins/naiveMessage'
import { defineStore } from 'pinia'
import type { IStoreAgent } from './type'

export const useAgentStore = defineStore({
  id: 'agent',
  state: (): IStoreAgent => ({
    aiMessage: [], // 智能问答最终信息
    question: '', // 当前问题
    fenJieList: [], // 分解问题列表
    checkedList: [], // 选中项
    disclosureList: [
      {
        question: '技术背景',
        answer: '提升汽车的转向性能',
      },
      {
        question: '技术问题',
        answer: '汽车转向稳定性差，汽车转向不足或转向过度',
      },
      {
        question: '技术方案',
        answer:
          '引入线控技术，结合电动助力，可以增加空间布局自由度，并通过皮带轮传动方式提升整车的 NVH性能。同时，配备角度调节机构和路感反馈模块，进一步优化用户体验。',
      },
    ], // 交底书列表
    atSelectData: [
      {
        code: 'competitive_analysis',
        val: '竞争分析',
        agentName: '竞争分析智能体',
        url: '/agent/competition',
      },
      {
        code: 'technology_tracking',
        val: '技术追踪',
        agentName: '技术追踪智能体',
        url: '/agent/technicalTracking',
      },
      // {
      //   code: 'intelligence',
      //   val: '情报获取',
      //   agentName: '情报获取智能体',
      //   url: '/agent/intelligence',
      // },
      {
        code: 'area_analysis',
        val: '区域分析',
        agentName: '区域分析报告智能体',
        url: '/agent/region',
      },
      {
        code: 'company_analysis',
        val: '公司分析',
        agentName: '公司分析报告智能体',
        url: '/agent/company',
      },
      {
        code: 'universities_analysis',
        val: '高校分析',
        agentName: '高校分析报告智能体',
        url: '/agent/universities',
      },
      {
        code: 'course_analysis',
        val: '学科分析',
        agentName: '学科分析报告智能体',
        url: '/agent/course',
      },
    ],
    curSessionId: '',
    changedLeftSession: '', // 左侧会话切换
    agentUser: 'abc-123', // 当前用户
    apiKeys: {},
  }),
  persist: [
    {
      paths: ['aiMessage', 'question', 'disclosureList'],
      storage: sessionStorage,
    },
  ],
  getters: {},
  actions: {
    // 获取系统配置
    async getSysConfigList() {
      if (Object.keys(this.apiKeys).length) return
      const [error, res] = await AgentApi.getSysConfigList({
        category: '智能体',
      })
      if (!error && res.code === 200) {
        res.data.forEach((item: any) => {
          this.apiKeys[item.key] = JSON.parse(item.value)
        })
      }
    },

    /**
     * 更新交底书列表
     *
     * @param list 要更新的交底书列表
     */
    updateDisclosureList(list: any[]) {
      this.disclosureList = list
    },

    // 创建SessionId
    async updatedCurSessionId(flag?: boolean) {
      // 判断是否已经登录
      const { checkLoginPermission } = usePermission()
      if (
        !checkLoginPermission({
          isAlert: true,
        })
      ) {
        return
      }
      const [error, res] = await KcQaApi.createSessionId()
      if (error) return
      if (res.code === 200) {
        this.curSessionId = res.data ?? ''
        if (flag) {
          gMessageSuccess({
            content: '新建会话成功！',
          })
        }
      } else {
        gMessageError({
          content: '新建会话失败！',
        })
      }
    },
  },
})
