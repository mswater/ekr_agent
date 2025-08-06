<!--
 * @Author: LYM
 * @Date: 2023-05-11 09:50:10
 * @LastEditors: LYM
 * @LastEditTime: 2023-05-13 13:20:24
 * @Description: 500
-->
<template>
  <n-result title="500 服务器累趴啦" description="服务器异常，正在竭力维修。">
    <template #icon>
      <img :src="E500Page" alt="" style="margin-top: 160px" />
    </template>
    <template #footer>
      <n-button @click="handleGoHome">返回首页</n-button>
    </template>
  </n-result>
</template>
<script lang="ts" setup>
import E500Page from '@/assets/images/500.webp'

const router = useRouter()

const handleGoHome = () => {
  router.push('/')
}
</script>
