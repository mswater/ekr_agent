/*
 * @Author: LYM
 * @Date: 2024-02-28 08:53:15
 * @LastEditors: LYM
 * @LastEditTime: 2024-07-19 09:16:48
 * @Description: Please set Description
 */
import type { App } from 'vue'
import EkrCopy from './EkrCopy.vue'

EkrCopy.install = (app: App): void => {
  app.component(EkrCopy.name as string, EkrCopy)
}

export default EkrCopy
