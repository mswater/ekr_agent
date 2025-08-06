/*
 * @Author: LYM
 * @Date: 2023-03-24 10:23:50
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-03-28 19:31:41
 * @Description: naive alert弹窗
 */

import '@/assets/styles/alert.less'
import { IconCircleCloseFilled, IconInfoFill, IconSuccessFill, IconWarningFill } from '@/icons'
import { createDiscreteApi, lightTheme, type ConfigProviderProps } from 'naive-ui'
import { computed } from 'vue'

const configProviderPropsRef = computed<ConfigProviderProps>(() => ({
  theme: lightTheme,
}))

const { dialog } = createDiscreteApi(['dialog'], {
  configProviderProps: configProviderPropsRef,
})

// 警告
export const gAlertWarning = (params?: any) => {
  const {
    title = '警告',
    content = '请勿随意操作哦！',
    positiveText = '确 认',
    negativeText = '取 消',
    closable = true,
    onPositiveClick = function () {},
    onNegativeClick = function () {},
    onClose = function () {},
  } = params ?? {}
  dialog.warning({
    title: title,
    closeOnEsc: false, // 通过点击 mask 关闭对话框
    maskClosable: false, // 通过点击 mask 关闭对话框
    closable: closable,
    class: 'dialog-style',
    content: () => {
      return h(
        'div',
        {
          class: 'alert-warning',
        },
        [
          h('span', {
            class: 'alert-warning-text',
            innerHTML: content,
            style: 'margin-left: 30px',
          }),
        ]
      )
    },
    positiveText: positiveText,
    negativeText: negativeText,
    icon: () => {
      return h(IconWarningFill, {
        class: 'alert-warning-icon',
        style: 'vertical-align: 2px; font-size: 20px; color: #f0a020',
      })
    },
    onPositiveClick: e => {
      onPositiveClick(e)
    },
    onNegativeClick: e => {
      onNegativeClick(e)
    },
    onClose,
  })
}

// 成功
export const gAlertSuccess = (params?: any) => {
  const {
    title = '成功',
    content = '恭喜您已经成功！',
    positiveText = '确 认',
    negativeText = '取 消',
    onPositiveClick = function () {},
    onNegativeClick = function () {},
    width = '370px',
  } = params ?? {}
  dialog.success({
    title: title,
    closeOnEsc: false, // 通过点击 mask 关闭对话框
    maskClosable: false, // 通过点击 mask 关闭对话框
    class: 'dialog-style',
    style: {
      width: width + '!important',
    },
    content: () => {
      return h(
        'div',
        {
          class: 'alert-success',
        },
        [
          h('span', {
            class: 'alert-success-text',
            innerHTML: content,
            style: 'margin-left: 30px',
          }),
        ]
      )
    },
    positiveText: positiveText,
    negativeText: negativeText,
    icon: () => {
      return h(IconSuccessFill, {
        class: 'alert-success-icon',
        style: 'vertical-align: 2px; font-size: 18px; color: #18a058',
      })
    },
    onPositiveClick: e => {
      onPositiveClick(e)
    },
    onNegativeClick: e => {
      onNegativeClick(e)
    },
  })
}

// 失败
export const gAlertError = (params?: any) => {
  const {
    title = '失败',
    content = '很遗憾，失败啦！',
    positiveText = '确 认',
    negativeText = '取 消',
    onPositiveClick = function () {},
    onNegativeClick = function () {},
  } = params ?? {}
  dialog.error({
    title: title,
    closeOnEsc: false, // 通过点击 mask 关闭对话框
    maskClosable: false, // 通过点击 mask 关闭对话框
    class: 'dialog-style',
    content: () => {
      return h(
        'div',
        {
          class: 'alert-error',
        },
        [
          h('span', {
            class: 'alert-error-text',
            innerHTML: content,
            style: 'margin-left: 30px',
          }),
        ]
      )
    },
    positiveText: positiveText,
    negativeText: negativeText,
    icon: () => {
      return h(IconCircleCloseFilled, {
        class: 'alert-error-icon',
        style: 'vertical-align: 2px; font-size: 18px; color: #d03050',
      })
    },
    onPositiveClick: e => {
      onPositiveClick(e)
    },
    onNegativeClick: e => {
      onNegativeClick(e)
    },
  })
}

// 信息
export const gAlertInfo = (params?: any) => {
  const {
    title = '信息',
    content = '这是一条信息！',
    positiveText = '确 认',
    negativeText = '取 消',
    onPositiveClick = function () {},
    onNegativeClick = function () {},
  } = params ?? {}
  dialog.info({
    title: title,
    closeOnEsc: false, // 通过点击 mask 关闭对话框
    maskClosable: false, // 通过点击 mask 关闭对话框
    class: 'dialog-style',
    content: () => {
      return h(
        'div',
        {
          class: 'alert-info',
        },
        [
          h('span', {
            class: 'alert-info-text',
            innerHTML: content,
            style: 'margin-left: 30px',
          }),
        ]
      )
    },
    positiveText: positiveText,
    negativeText: negativeText,
    icon: () => {
      return h(IconInfoFill, {
        class: 'alert-info-icon',
        style: 'vertical-align: 2px; font-size: 18px; color: #2080f0',
      })
    },
    onPositiveClick: e => {
      onPositiveClick(e)
    },
    onNegativeClick: e => {
      onNegativeClick(e)
    },
  })
}

type stringKey = Record<string, any>
const gAlertObj: stringKey = {
  info: {
    icon: IconInfoFill,
    color: '#2080f0',
  },
  warning: {
    icon: IconWarningFill,
    color: '#f0a020',
  },
  success: {
    icon: IconSuccessFill,
    color: '#18a058',
  },
  error: {
    icon: IconCircleCloseFilled,
    color: '#d03050',
  },
}

export type Type = 'default' | 'error' | 'info' | 'success' | 'warning' | undefined
interface IGAlert {
  title?: string
  content?: string
  type?: Type
  positiveText?: string
  negativeText?: string
  onPositiveClick?: any
  onNegativeClick?: any
}
// 统一
export const gAlert = (params?: IGAlert) => {
  const {
    title = '信息',
    content = '这是一条信息！',
    type = 'default',
    positiveText = '确认',
    negativeText = '取 消',
    onPositiveClick = function () {},
    onNegativeClick = function () {},
  } = params ?? {}
  dialog.create({
    type,
    title,
    closeOnEsc: false, // 通过点击 mask 关闭对话框
    maskClosable: false, // 通过点击 mask 关闭对话框
    class: 'dialog-style',
    content: () => {
      return h(
        'div',
        {
          class: 'alert',
        },
        [
          h('span', {
            class: 'alert-text',
            innerHTML: content,
            style: 'margin-left: 30px',
          }),
        ]
      )
    },
    positiveText: positiveText,
    negativeText: negativeText,
    icon: () => {
      return (
        gAlertObj[type] &&
        h(gAlertObj[type].icon, {
          class: 'alert-icon',
          style: `vertical-align:2px; font-size: 18px; color: ${gAlertObj[type].color}`,
        })
      )
    },
    onPositiveClick: e => {
      onPositiveClick(e)
    },
    onNegativeClick: e => {
      onNegativeClick(e)
    },
  })
}
