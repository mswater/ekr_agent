/*
 * @Author: LYM
 * @Date: 2023-11-23 14:42:52
 * @LastEditors: LYM
 * @LastEditTime: 2024-07-19 09:16:41
 * @Description: Please set Description
 */
import type { App } from 'vue'
import EkrDialog from './EkrDialog.vue'

EkrDialog.install = (app: App): void => {
  app.component(EkrDialog.name as string, EkrDialog)
}

export default EkrDialog
