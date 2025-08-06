/*
 * @Author: LYM
 * @Date: 2024-10-15 10:51:16
 * @LastEditors: LYM
 * @LastEditTime: 2024-10-15 10:52:00
 * @Description: 单独引入组件
 */
import type { App } from 'vue'
import EkrVerify from './EkrVerify.vue'

EkrVerify.install = (app: App): void => {
  app.component(EkrVerify.name as string, EkrVerify)
}

export default EkrVerify
