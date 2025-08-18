<!--
 * @Description:
 * @Author: Wu Fengmin
 * @Date: 2025-06-26 10:19:26
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 11:01:54
-->
<template>
  <div class="main-view">
    <n-layout has-sider>
      <LeftSide />
      <n-layout class="container-radius">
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
import LeftSide from '@/views/agent/components/left-side/index.vue'

const collapsed = ref(false)
const route = useRoute()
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
</script>
<style lang="less" scoped>
.main-view {
  min-height: 100vh;
  background-image: url(@/assets/images/agent/bg.png);
  background-position: left top;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: 100% 100%;
  padding: 5px 5px 5px 0;
  > .n-layout {
    background-color: transparent !important;
  }
  .container-radius {
    border-radius: 10px;
    background: url(/src/assets/images/agent/right-bj-2.png) no-repeat;
    background-attachment: fixed;
    background-size: 100% 100%;
    background-position-x: 60px;
  }
}
.layout-container {
  height: 100%;
  min-width: @layout-min-width;
}
</style>
