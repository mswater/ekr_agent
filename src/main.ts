/*
 * @Description: 项目入口文件
 * @Author: Chen Fengtao
 * @Date: 2023-02-09 11:13:39
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-17 17:21:37
 */
import { createApp } from 'vue'

import App from './App.vue'
import { setupRouter } from './router'

import setupCustomComponents from '@/components/index'
import directives from '@/directives'
import {
  setupMatomo,
  setupNaive,
  setupNaiveDiscreteApi,
  setupWebOfficeSDK,
  setupOpenSDK,
} from '@/plugins'
import pinia from '@/stores/store'
// 防xss攻击
import VueDOMPurifyHTML from 'vue-dompurify-html'
// 通用字体
import 'vfonts/Lato.css'
// 等宽字体
import 'vfonts/FiraCode.css'
import './assets/styles/main.less'
// 引入国旗样式库
import 'flag-icons/css/flag-icons.min.css'

// 图片预览
import VueViewer from 'v-viewer'
import 'viewerjs/dist/viewer.css'

// 数学公式
import '@/utils/mathJax'
import 'mathjax/es5/tex-svg'

const app = createApp(App)

// 全局注册naive-ui组件
setupNaive(app)

// 挂载 naive-ui 脱离上下文的 Api
setupNaiveDiscreteApi(app)

//埋点
setupMatomo(app)

// 挂载路由
setupRouter(app)

setupWebOfficeSDK(app)
setupOpenSDK(app)

// 挂载Pinia
app.use(pinia).use(setupCustomComponents).use(VueDOMPurifyHTML).use(directives).use(VueViewer)

app.mount('#app')

// 处理https问题
if (window.location.protocol === 'http:' && window.location.host === 'aipat.cnki.net') {
  window.location.href =
    'https://' + window.location.host + window.location.pathname + window.location.search
}
