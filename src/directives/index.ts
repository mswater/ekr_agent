/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2023-11-30 10:45:54
 * @LastEditors: LYM
 * @LastEditTime: 2024-12-31 11:22:51
 */
import highlight from './highlight'
import loading from './loading'
import renderMarkdown from './markdown'
import clickOutside from './clickOutside'

// 自定义指令
const directives: any = {
  loading,
  highlight,
  renderMarkdown,
  clickOutside,
}

// 批量注册指令
export default {
  install(Vue: { directive: (arg0: string, arg1: any) => void }) {
    Object.keys(directives).forEach(key => {
      Vue.directive(key, directives[key])
    })
  },
}
