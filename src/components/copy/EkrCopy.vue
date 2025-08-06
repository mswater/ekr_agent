<!--
 * @Author: LYM
 * @Date: 2024-02-28 08:53:04
 * @LastEditors: LYM
 * @LastEditTime: 2024-02-28 09:16:47
 * @Description: 复制
-->
<template>
  <span>
    <n-tooltip placement="top" trigger="hover">
      <template #trigger>
        <IconCopy class="copy" @click="handleCopy(text)"></IconCopy>
      </template>
      <span>复制</span>
    </n-tooltip>
  </span>
</template>

<script lang="ts">
import { handleCopy } from '@/utils'
import { IconCopy } from '@/icons'

export default defineComponent({
  name: 'EkrCopy',
  props: {
    text: {
      type: String,
      required: true,
    },
  },
  components: { IconCopy },
  setup(props) {
    return {
      handleCopy,
    }
  },
})
</script>

<style lang="less" scoped></style>
