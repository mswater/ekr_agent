<!--
 * @Author: LYM
 * @Date: 2023-05-11 09:31:50
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-11-13 11:14:22
 * @Description: 404
-->
<template>
  <div class="custom-result">
    <n-result title="没有此功能的使用权限。" description="">
      <template #icon>
        <img :src="E403Page" alt="" style="margin-top: 160px; width: 600px" />
      </template>
      <template #footer>
        <n-button @click="handleGoHome">返回首页</n-button>
      </template>
    </n-result>
  </div>
</template>
<script lang="ts" setup>
import E403Page from '@/assets/images/no-permission.webp'

const router = useRouter()

const handleGoHome = () => {
  router.push('/')
}
</script>
<style lang="less" scoped>
.custom-result {
  :deep(.n-result) {
    --n-title-font-size: 26px !important;
  }
}
</style>
