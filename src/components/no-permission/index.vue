<!--
 * @Author: LYM
 * @Date: 2024-03-04 09:01:28
 * @LastEditors: LYM
 * @LastEditTime: 2024-07-12 14:31:30
 * @Description: Please set Description
-->
<template>
  <n-result title="您没有权限查看此文献" description="">
    <template #icon>
      <img class="e403-img" :src="E403PageRef" alt="" style="margin-top: 100px; width: 100%" />
    </template>
  </n-result>
</template>
<script lang="ts">
import E403Page from '@/assets/images/403.png'

export default defineComponent({
  name: 'EkrNoPermission',
  setup() {
    const E403PageRef = E403Page

    return {
      E403PageRef,
    }
  },
})
</script>
<style lang="less" scope>
:deep(.n-result) {
  .e403-img {
    width: 100%;
  }
}
</style>
