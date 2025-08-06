<!--
 * @Description: 页面布局
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 14:08:05
 * @LastEditors: LYM
 * @LastEditTime: 2024-10-26 18:56:20
-->
<template>
  <div ref="layoutRef" class="layout-container">
    <BlankHeader v-if="route.meta.onlyLogin"></BlankHeader>
    <HeaderView v-else :class="{ 'banner-header': isInBanner }"></HeaderView>
    <MainView :class="{ 'hide-footer': route.meta.hideFooter }"></MainView>
    <EkrCustomer />
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { /* FooterView,  */ HeaderView, MainView, BlankHeader } from './index'

const route = useRoute()

const isInBanner = computed(() => {
  return route.meta.header === 'banner'
})

onMounted(() => {})
</script>

<style lang="less" scoped>
.layout-container {
  height: 100%;
  min-width: @layout-min-width;
}
</style>
