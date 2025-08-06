/*
 * @Author: zxin
 * @Date: 2024-12-05 10:24:08
 * @LastEditors: liqingying
 * @LastEditTime: 2024-12-10 19:26:28
 * @Description: Please set Description
 */
import type { App } from 'vue'
import EkrQaPraise from './EkrQaPraise.vue'

EkrQaPraise.install = (app: App): void => {
  app.component(EkrQaPraise.name, EkrQaPraise)
}

export default EkrQaPraise
