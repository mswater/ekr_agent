<!--
 * @Author: LYM
 * @Date: 2023-03-24 20:38:19
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-07-18 14:37:37
 * @Description: 空数据列表empty-des
-->
<template>
  <div class="empty" :class="{ hide: loading }">
    <n-empty :show-icon="false">
      <img class="empty-img" :style="imgStyle" :src="imageUrl" alt="" />
      <template #extra>
        <span class="empty-des" v-if="description"> {{ description }} </span>
      </template>
    </n-empty>
  </div>
</template>

<script lang="ts">
import type { CSSProperties } from 'vue'

export default defineComponent({
  name: 'EkrEmptyList',
  props: {
    description: {
      type: String,
      required: false,
      default: '',
    },
    w: {
      type: String,
      required: false,
      default: '200px',
    },
    h: {
      type: String,
      required: false,
      default: '100%',
    },
    url: {
      type: String,
      required: false,
      default: '/images/common-list-empty.webp',
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const imgStyle = computed(() => {
      return {
        width: props.w,
        height: props.h,
      } as CSSProperties
    })

    const imageUrl = computed(() => {
      return (
        props.url.indexOf(import.meta.env.VITE_PUBLIC_PATH) !== -1
          ? props.url
          : import.meta.env.VITE_PUBLIC_PATH + props.url
      ).replace(/\/\//g, '/')
    })

    return {
      imgStyle,
      imageUrl,
    }
  },
})
</script>

<style lang="less" scoped>
.empty {
  &-des {
    font-size: 12px;
    color: #748095;
    margin-top: 15px;
  }
  &.hide {
    visibility: hidden;
  }
}
</style>
