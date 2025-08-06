<!--
 * @Description: 弹窗组件
 * @Author: liqingying
 * @Date: 2023-03-23 09:11:34
 * @LastEditors: Xie YiMing
 * @LastEditTime: 2024-12-14 14:05:28
-->
<template>
  <n-modal v-model:show="isShowDialog" :display-directive="displayDirective" @after-leave="onClose">
    <n-card
      :style="{ width: width, height: height }"
      :title="title"
      :bordered="false"
      size="huge"
      role="dialog"
      aria-modal="true"
      :header-style="headerStyle"
      :content-style="contentStyle"
      :footer-style="footerStyle"
    >
      <template #header-extra>
        <n-button text @click="onClose">
          <n-icon><IconCloseBold /></n-icon>
        </n-button>
      </template>
      <slot></slot>
      <template #footer>
        <slot name="footer-content"></slot>
        <div class="footer-buttons" v-if="hasFooterButtons">
          <n-button type="primary" ghost @click="onCancel">{{ cancelButtonText }}</n-button>
          <slot name="mid-buttons"></slot>
          <n-button type="primary" :loading="loading" @click="onConfirm" :disabled="disabled">{{
            confirmButtonText
          }}</n-button>
          <slot name="other-buttons"></slot>
        </div>
      </template>
    </n-card>
  </n-modal>
</template>

<script lang="ts">
import { IconCloseBold } from '@/icons'

export default defineComponent({
  name: 'EkrDialog',
  props: {
    isShow: {
      type: Boolean,
      required: true,
    },
    title: {
      type: String,
      default: '',
    },
    width: {
      type: String,
      default: '700px',
    },
    height: {
      type: String,
      default: 'auto',
    },
    hasFooterButtons: {
      type: Boolean,
      default: true,
    },
    confirmButtonText: {
      type: String,
      default: '确定',
    },
    cancelButtonText: {
      type: String,
      default: '取消',
    },
    headerStyle: {
      type: Object,
      default: () => {},
    },
    contentStyle: {
      type: Object,
      default: () => {},
    },
    footerStyle: {
      type: Object,
      default: () => {},
    },
    loading: {
      type: Boolean,
      default: false,
    },
    displayDirective: {
      // 弹窗条件渲染
      type: String,
      default: 'if',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  components: { IconCloseBold },
  setup(props, { emit }) {
    const isShowDialog = ref(false)
    watchEffect(() => {
      isShowDialog.value = props.isShow
    })

    // 关闭弹窗
    const onClose = () => {
      emit('update:isShow', false)
      emit('close')
    }
    // 点击取消
    const onCancel = () => {
      onClose()
      emit('cancel')
    }
    // 点击确认
    const onConfirm = () => {
      emit('confirm')
    }

    return {
      isShowDialog,
      onClose,
      onCancel,
      onConfirm,
    }
  },
})
</script>

<style lang="less" scoped>
.n-modal {
  :deep(.n-card-header) {
    .n-card-header__extra {
      .n-button {
        font-size: 24px;
        color: #99a2b1;
        &:hover {
          color: #748095;
        }
      }
    }
    .n-card-header__main {
      font-weight: 600;
    }
  }
  :deep(.n-card__content) {
    height: calc(100% - 84px);
    position: relative;
  }
  .footer-buttons {
    display: flex;
    justify-content: flex-end;
    :deep(.n-button) {
      min-width: 100px;
      & + .n-button {
        margin-left: 10px;
      }
    }
  }
}
</style>
