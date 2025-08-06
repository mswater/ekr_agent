<!--
 * @Author: LYM
 * @Date: 2023-05-11 09:31:50
 * @LastEditors: LYM
 * @LastEditTime: 2023-05-13 13:21:11
 * @Description: 404
-->
<template>
  <n-result title="404 资源不存在哦" description="页面不存在或者您没有权限访问。">
    <template #icon>
      <img :src="E404Page" alt="" style="margin-top: 160px" />
    </template>
    <template #footer>
      <n-button @click="handleGoHome">返回首页</n-button>
    </template>
  </n-result>
</template>
<script lang="ts" setup>
import E404Page from '@/assets/images/404.webp'

const router = useRouter()

const handleGoHome = () => {
  router.push('/')
}
</script>
