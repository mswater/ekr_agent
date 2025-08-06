/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2023-02-22 15:47:56
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-11 14:19:42
 */
/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 自定义环境变量的 TypeScript 智能提示
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_PUBLIC_PATH: string
  readonly VITE_BASE_URL: string
  readonly VITE_USER_BASE_URL: string
  readonly VITE_LOGIN_URL: string
  readonly VITE_ACCOUNT_URL: string
  readonly VITE_PATENT_DOMAIN: string
  readonly VITE_EVENT_SOURCE_URL: string
  readonly VITE_TRANSLATE_API: string
  readonly VITE_KC_BASE_URL: string
  readonly VITE_KC_DOMAIN_URL: string
  readonly VITE_EDU_BASE_URL: string
  readonly VITE_OKMS_BASE_URL: string
  // 更多环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare type Recordable<T = any> = Record<string, T>

declare module 'gsap'
declare module 'number-precision'
declare module 'accounting'
declare module 'js-cookie'
declare module 'd3'
// 声明window上挂载 全局方法src\plugins\naiveDiscreteApi.ts
declare interface Window {
  $message: any
  $dialog: any
  $notification: any
  $loading: any
  LoginSucess: Function
  Ecp_LogoutOptr: Function
  LayInitComplete: Function
  _paq: any
  Ecp_ShowLoginLayer2: Function
  Ecp_LogoutOptr_my: Function
  MathJax: any
  showClaimForm: Function
  showSingleDrawing: Function
  clipboardData: any
  $WebOfficeSDK: any
  offsetWidth: any
  offsetHeight: any
  $OpenSDK: any
}

declare module 'vue-matomo'

declare module 'tag-canvas'

declare module 'html2canvas'

declare module 'vue3-scroll-seamless'

declare module 'highcharts'

declare module 'crypto-js'

declare module '@vue-office/pdf'

declare module '@/assets/lib/web-office-sdk-solution-v2.0.3.es.js' {
  const WebOfficeSDK: any
  export default WebOfficeSDK
}

declare module '@/assets/lib/open-jssdk-v0.0.13.es.js' {
  const WebOfficeSDK: any
  export default WebOfficeSDK
}

declare module 'markdown-it'
declare module 'markdown-it-multimd-table'
declare module 'highlight.js'

declare module 'jquery'

declare module '@wangeditor/editor-for-vue'
