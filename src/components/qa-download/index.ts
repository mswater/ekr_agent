/*
 * @Author: zxin
 * @Date: 2024-12-05 10:11:58
 * @LastEditors: zxin
 * @LastEditTime: 2024-12-05 10:11:58
 * @Description: Please set Description
 */
import type { App } from 'vue'
import EkrQaDownload from './EkrQaDownload.vue'

EkrQaDownload.install = (app: App): void => {
  app.component(EkrQaDownload.name, EkrQaDownload)
}

export default EkrQaDownload
