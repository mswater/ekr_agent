/*
 * @Author: LYM
 * @Date: 2023-03-24 21:42:03
 * @LastEditors: LYM
 * @LastEditTime: 2023-03-24 21:45:09
 * @Description: 单独引入组件
 */
import type { App } from 'vue'
import EkrCustomer from './EkrCustomer.vue'

EkrCustomer.install = (app: App): void => {
  app.component(EkrCustomer.name as string, EkrCustomer)
}

export default EkrCustomer
