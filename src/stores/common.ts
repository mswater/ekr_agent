/*
 * @Author: LYM
 * @Date: 2024-03-27 13:45:44
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-05 15:33:44
 * @Description: 公共store
 */
import { defineStore } from 'pinia'

export const useCommonStore = defineStore({
  id: 'common',
  state: () => ({
    layout: {
      menuCollapse: false, // 控制菜单收缩
      searchFilterPanel: false, // 控制检索左侧分组展开收缩
    },
    stopAi: false,
    isProfessional: false, // 专业版
    checkFileList: {} as any, // 检查PDF文件是否存在
  }),
  persist: [],
  getters: {},
  actions: {},
})
