/*
 * @Description:
 * @Author: Ma MengRu
 * @Date: 2024-03-19 16:36:34
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-06 09:20:39
 */
import { defineStore } from 'pinia'
import type { IStorePanorama } from './types'

export const usePanoramaStore = defineStore({
  id: 'PanoramaReport',
  state: (): IStorePanorama => ({
    isSetLoading: false, // 设置的loading
    chartConfig: {
      isShowData: true, // 是否显示数值
      colorIndex: 0,
      axisTitSize: 12, // x/y轴标题字体大小
      axisDataSize: 12, // x/y轴数值大小
      legendSize: 12, // 图例字体大小
      dataSize: 12, // 显示数值大小
    },
  }),
  persist: [
    {
      paths: ['curType'],
      storage: localStorage,
    },
    {
      paths: ['curConfigOptions'],
      storage: sessionStorage,
    },
  ],
  getters: {},
  actions: {},
})
