<!--
 * @Description: 根组件
 * @Author: Chen Fengtao
 * @Date: 2023-02-09 10:22:09
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-07-23 16:46:48
-->
<script setup lang="ts">
import { themeSetting } from '@/config/index'
import { dateZhCN, zhCN, type GlobalThemeOverrides } from 'naive-ui'
/**
 * js 文件下使用这个做类型提示
 * @type import('naive-ui').GlobalThemeOverrides
 */
const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: themeSetting.primary,
    primaryColorHover: themeSetting.primaryHover,
    primaryColorPressed: themeSetting.primaryHover,
    fontSize: '0.875rem',
  },
  Input: {
    fontSizeMedium: '0.875rem',
    heightMedium: '2.125rem',
  },
  Button: {
    colorHover: '',
    fontSizeMedium: '0.875rem',
    iconSizeMedium: '1.125rem',
    heightMedium: '2.125rem',
    fontSizeSmall: '0.875rem',
    // iconSizeSmall: '0.875rem',
    heightSmall: '1.75rem',
    fontSizeTiny: '0.75rem',
    iconSizeTiny: '0.875rem',
    heightTiny: '1.375rem',
  },
  Tooltip: {
    color: 'rgba(255, 255, 255, 1)',
    textColor: '#333333',
  },
  Checkbox: {
    fontSizeMedium: '0.875rem',
    sizeMedium: '1rem',
  },
  Collapse: {
    fontSize: '0.875rem',
  },
  Tag: {
    fontSizeSmall: '0.75rem',
    heightSmall: '1.25rem',
  },
  Menu: {
    peers: {
      Dropdown: {
        fontSizeLarge: '0.875rem',
        optionHeightLarge: '2.5rem',
      },
    },
    itemHeight: '2.265rem',
  },
  Select: {
    optionFontSize: '0.875rem',
    peers: {
      InternalSelection: {
        fontSizeMedium: '0.875rem',
        arrowSize: '1rem',
        clearSize: '1rem',
      },
      InternalSelectMenu: {
        optionFontSizeMedium: '0.875rem',
        // optionHeightMedium: '2.125rem',
      },
    },
  },
  // TODO
  Cascader: {
    optionFontSize: '0.875rem',
    peers: {
      InternalSelection: {
        fontSizeMedium: '0.875rem',
      },
      InternalSelectMenu: {
        optionFontSizeMedium: '0.875rem',
        optionHeightMedium: '2.125rem',
      },
    },
  },
  DatePicker: {
    peers: {
      Input: {
        fontSizeMedium: '0.875rem',
        clearSize: '1rem',
        iconSize: '1rem',
      },
    },
  },
  DataTable: {
    fontSizeMedium: '0.875rem',
  },
  Pagination: {
    itemFontSizeMedium: '0.875rem',
    itemSizeMedium: '1.75rem',
    peers: {
      Select: {
        peers: {
          InternalSelection: {
            fontSizeSmall: '0.875rem',
            heightSmall: '1.75rem',
          },
        },
      },
    },
  },
  Tabs: {
    tabFontSizeMedium: '0.875rem',
  },
  Radio: {
    buttonHeightMedium: '2.125rem',
    fontSizeMedium: '0.875rem',
  },
}

const locale = zhCN
const dateLocale = dateZhCN
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides" :locale="locale" :date-locale="dateLocale">
    <RouterView />
  </n-config-provider>
</template>

<style>
#app,
.n-config-provider {
  height: 100%;
}
</style>
