/*
 * @Description: 导出组件
 * @Author: Chen Fengtao
 * @Date: 2023-03-27 14:46:04
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-03-01 18:28:05
 */
import type { App } from 'vue'
import EkrNoPermission from './index.vue'

EkrNoPermission.install = (app: App): void => {
  app.component(EkrNoPermission.name, EkrNoPermission)
}

export default EkrNoPermission
