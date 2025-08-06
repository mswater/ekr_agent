<!--
 * @Description: Logo-report
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 16:24:13
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-03-18 14:29:19
-->
<template>
  <div class="logo">
    <IconData3D />
    <h3 @click="linkToHome">应用报告</h3>
  </div>
</template>

<script lang="ts" setup>
import { IconData3D } from '@/icons'

const router = useRouter()

onMounted(() => {})

function linkToHome() {
  router.push({ path: '/report' })
}
</script>

<style scoped lang="less">
@text-color: #333;
.logo {
  height: @header-height;
  display: flex;
  align-items: center;
  .icon {
    font-size: 45px;
  }
  img {
    height: 38px;
  }
  h3 {
    color: #000;
    cursor: pointer;
    font-size: 22px;
    font-weight: bold;
    margin-left: 10px;
  }
}
</style>
