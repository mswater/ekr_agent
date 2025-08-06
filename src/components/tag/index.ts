/*
 * @Author: LYM
 * @Date: 2023-03-17 19:28:34
 * @LastEditors: liqingying
 * @LastEditTime: 2023-07-25 17:52:11
 * @Description: 单独引入组件
 */

import type { App } from 'vue'
import EkrTag from './EkrTag.vue'

EkrTag.install = (app: App): void => {
  app.component(EkrTag.name, EkrTag)
}

export default EkrTag
