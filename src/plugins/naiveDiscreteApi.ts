/*
 * @Description: 脱离上下文的 API
 * @Author: Chen Fengtao
 * @Date: 2023-02-14 15:16:00
 * @LastEditors: LYM
 * @LastEditTime: 2023-03-28 09:45:51
 */

import { createDiscreteApi, lightTheme, type ConfigProviderProps } from 'naive-ui'
import { computed, type App } from 'vue'
import { gAlert, gAlertError, gAlertInfo, gAlertSuccess, gAlertWarning } from './naiveALert'
import {
  gMessage,
  gMessageError,
  gMessageInfo,
  gMessageSuccess,
  gMessageWarning,
  gMessageLoading,
} from './naiveMessage'

export function setupNaiveDiscreteApi(app: App<Element>) {
  const configProviderPropsRef = computed<ConfigProviderProps>(() => ({
    // theme: themeRef.value === 'light' ? lightTheme : darkTheme,
    theme: lightTheme,
  }))

  const { message, notification, dialog, loadingBar } = createDiscreteApi(
    ['message', 'dialog', 'notification', 'loadingBar'],
    {
      configProviderProps: configProviderPropsRef,
    }
  )

  // suppressImplicitAnyIndexErrors
  window['$message'] = message
  window['$dialog'] = dialog
  window['$notification'] = notification
  window['$loading'] = loadingBar

  const appContext = app.config.globalProperties
  // message信息
  // appContext.$message = message
  // dialog弹窗
  // appContext.$dialog = dialog
  // notification通知
  // appContext.$notification = notification
  // loading加载
  // appContext.$loading = loadingBar

  /**
   * 自定义全局api
   */

  // alert
  appContext.$gAlert = gAlert
  appContext.$alertWarning = gAlertWarning
  appContext.$alertSuccess = gAlertSuccess
  appContext.$alertError = gAlertError
  appContext.$alertInfo = gAlertInfo

  // message
  appContext.$gMessage = gMessage
  appContext.$gMessageError = gMessageError
  appContext.$gMessageInfo = gMessageInfo
  appContext.$gMessageSuccess = gMessageSuccess
  appContext.$gMessageWarning = gMessageWarning
  appContext.$gMessageLoading = gMessageLoading
}
