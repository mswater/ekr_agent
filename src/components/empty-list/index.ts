/*
 * @Author: LYM
 * @Date: 2023-03-24 21:42:03
 * @LastEditors: LYM
 * @LastEditTime: 2023-03-24 21:45:09
 * @Description: 单独引入组件
 */
import type { App } from 'vue'
import EkrEmptyList from './EkrEmptyList.vue'

EkrEmptyList.install = (app: App): void => {
  app.component(EkrEmptyList.name as string, EkrEmptyList)
}

export default EkrEmptyList
