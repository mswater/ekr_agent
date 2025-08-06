/*
 * @Author: LYM
 * @Date: 2023-08-04 09:58:37
 * @LastEditors: LYM
 * @LastEditTime: 2023-08-04 10:06:57
 * @Description: WebOffice SDK 全局挂载
 */

import type { App } from 'vue'
import WebOfficeSDK from '@/assets/lib/web-office-sdk-solution-v2.0.3.es.js'

export const setupWebOfficeSDK = (app: App<Element>) => {
  app.config.globalProperties.$WebOfficeSDK = WebOfficeSDK

  window['$WebOfficeSDK'] = WebOfficeSDK
}
