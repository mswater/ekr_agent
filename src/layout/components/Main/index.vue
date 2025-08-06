<!--
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 14:18:36
 * @LastEditors: LYM
 * @LastEditTime: 2024-03-13 11:22:54
-->
<template>
  <div class="main-view">
    <RouterView />
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
onMounted(() => {})
</script>

<style scoped lang="less">
.main-view {
  min-height: calc(100% - @header-height);
  background-color: #f7f7f7;
  &.hide-footer {
    min-height: calc(100% - @header-height);
  }
}
</style>
