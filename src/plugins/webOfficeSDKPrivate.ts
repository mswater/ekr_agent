/*
 * @Author: LYM
 * @Date: 2023-08-04 09:58:37
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-17 17:22:45
 * @Description: WebOffice SDK 全局挂载
 */

import type { App } from 'vue'
import OpenSDK from '@/assets/lib/open-jssdk-v0.0.13.es.js'

export const setupOpenSDK = (app: App<Element>) => {
  app.config.globalProperties.$OpenSDK = OpenSDK

  window['$OpenSDK'] = OpenSDK
}
