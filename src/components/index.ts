/*
 * @Author: LYM
 * @Date: 2023-03-17 19:30:24
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-06 09:41:16
 * @Description: 注册所有组件： main.ts 引入整个组件库
 */
import type { App } from 'vue'

import EkrCopy from './copy'
import EkrCustomer from './customer/EkrCustomer.vue'
import EkrDialog from './dialog/EkrDialog.vue'
import EkrEmptyList from './empty-list'
import EkrNoPermission from './no-permission'
import EkrQaDownload from './qa-download'
import EkrQaPraise from './qa-praise'
import EkrTag from './tag'
import EkrVerify from './verifition/EkrVerify.vue'

const components = [
  EkrDialog,
  EkrEmptyList,
  EkrCopy,
  EkrVerify,
  EkrCustomer,
  EkrQaDownload,
  EkrQaPraise,
  EkrNoPermission,
  EkrTag,
]

// 定义 install 方法， App 作为参数
const install = (app: App): void => {
  // 遍历注册所有组件
  components.map(component => app.component(component.name as string, component))
}

export { EkrCopy, EkrCustomer, EkrDialog, EkrEmptyList, EkrNoPermission, EkrTag, EkrVerify }

export default { install }
