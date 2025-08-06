<!--
 * @Description: main width left menu
 * @Author: Chen Fengtao
 * @Date: 2024-03-08 16:16:01
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-04-15 09:55:04
-->
<template>
  <div class="main-view">
    <n-layout has-sider>
      <n-layout-sider
        bordered
        collapse-mode="width"
        :collapsed-width="64"
        :width="240"
        :collapsed="collapsed"
        @collapse="collapsed = true"
        @expand="collapsed = false"
        class="main-view-sider"
      >
        <div class="collapse-btn">
          <h3 v-show="!collapsed">导航</h3>
          <span>
            <IconMenuFoldFill v-if="!collapsed" @click="collapsed = true"></IconMenuFoldFill>
            <IconMenuUnfoldFill v-else @click="collapsed = false"></IconMenuUnfoldFill>
          </span>
        </div>
        <n-scrollbar style="height: calc(100% - 50px)">
          <n-menu
            v-model:value="activeKey"
            :collapsed="collapsed"
            :collapsed-width="64"
            :collapsed-icon-size="22"
            :options="menuOptions"
            :default-expanded-keys="defaultExpandedKeys"
            @update:value="handleMenuChange"
            @update:expanded-keys="handleUpdateExpandedKeys"
          />
        </n-scrollbar>
      </n-layout-sider>
      <n-layout>
        <RouterView v-slot="{ Component }">
          <keep-alive :include="cachedRoutesNames">
            <component :is="Component" />
          </keep-alive>
        </RouterView>
      </n-layout>
    </n-layout>
  </div>
</template>

<script lang="ts" setup>
import { IconMenuFoldFill, IconMenuUnfoldFill } from '@/icons'
import { useCommonStore } from '@/stores/common'
import type { MenuOption } from 'naive-ui'

const props = defineProps({
  menuOptions: {
    type: Array as PropType<MenuOption[]>,
    default: () => [],
  },
  defaultExpendedKeys: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
})

const activeKey = ref<string | null>(null)
const collapsed = ref(false)
const commonStore = useCommonStore()
watch(
  () => commonStore.layout.menuCollapse,
  () => {
    collapsed.value = commonStore.layout.menuCollapse
  },
  {
    immediate: true,
  }
)
const route = useRoute()
watch(
  () => route.path,
  () => {
    /* const temp = menuOptions.find((item: MenuOption) => {
      return currentPath.includes(item?.key as string)
    }) */
    // activeKey.value = temp ? (temp.key as string) : currentPath
    activeKey.value = route.path
  },
  {
    immediate: true,
  }
)

const handleMenuChange = (key: string) => {
  if (
    key === '/workspace' ||
    key === '/workspace/history/search' ||
    key === '/workspace/history/view' ||
    key === '/workspace/history/download' ||
    key === '/workbench/patentProposal' ||
    key === '/report' ||
    key === '/report/list' ||
    key === '/report/analysis' ||
    key === '/applicantGroup/index'
  ) {
    activeKey.value = route.path
  }
}

// 缓存路由
const cachedRoutesNames = ref<string>()
watch(
  route,
  () => {
    cachedRoutesNames.value = route.meta.keepAlive ? (route.name as string) : ''
  },
  {
    immediate: true,
    deep: true,
  }
)

const defaultExpandedKeys = ref([...props.defaultExpendedKeys])
const handleUpdateExpandedKeys = (keys: string[]) => {
  defaultExpandedKeys.value = keys
}
</script>

<style scoped lang="less">
.main-view {
  min-height: calc(100% - @header-height);
  background-color: #f7f7f7;
  &.hide-footer {
    min-height: calc(100% - @header-height);
  }
  :deep(.n-menu) {
    padding-right: 5px;
    .n-menu-item-content {
      &::before {
        right: 0;
      }
      &.n-menu-item-content--selected {
        border-right: 4px solid #0765e9;
      }
      &.n-menu-item-content--child-active {
        .icon {
          color: var(--n-item-text-color-active);
        }
      }
      .icon {
        color: #495973;
      }
    }
    .n-menu-item-content__icon {
      margin-top: -4px;
    }
    .n-menu-item-content-header {
      position: relative;
      .beta {
        position: absolute;
        width: 32px;
        height: 14px;
        border-radius: 6px 0px 6px 0px;
        background: linear-gradient(0deg, #35aafe 0%, #eab2fd 100%);
        line-height: 12px;
        font-size: 12px;
        text-align: center;
        top: 0px;
        color: #fff;
        margin-left: 3px;
      }
    }
  }
  :deep(
      .n-scrollbar > .n-scrollbar-rail.n-scrollbar-rail--vertical,
      .n-scrollbar + .n-scrollbar-rail.n-scrollbar-rail--vertical
    ) {
    right: 0;
  }
}
:deep(.n-layout) {
  height: calc(100vh - @header-height);
  background: #fafbfc;
}
.collapse-btn {
  display: flex;
  height: 50px;
  border-bottom: 1px solid #dfe1e6;
  justify-content: space-between;
  padding: 0 14px 0 10px;
  align-items: center;
  color: #aaa;
  h3 {
    font-size: 14px;
    min-width: 30px;
    padding-left: 8px;
    white-space: nowrap;
  }
  .icon {
    font-size: 18px;
    cursor: pointer;
    margin-left: 12px;
    &:hover {
      color: @primary-color;
    }
  }
}
</style>
