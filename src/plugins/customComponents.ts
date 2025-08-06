/*
 * @Description: 全局注册自定义组件
 * @Author: Chen Fengtao
 * @Date: 2023-02-09 11:13:39
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2023-03-17 13:56:06
 */
import type { App } from 'vue'

export function setupCustomComponents(app: App<Element>) {
  // @ts-nocheck
  const modules: Component<any, any, any> = import.meta.glob('@/components/**/*.vue', {
    eager: true,
    import: 'default',
  })

  for (const path in modules) {
    const componentName = path.replace(/\/[\w|/]+\//, '').replace(/\.vue$/, '') // 获取组件默认名称
    app.component(componentName, modules[path])
  }
}
