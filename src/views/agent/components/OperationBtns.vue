<!--
 * @Description: 操作按钮
 * @Author: Xie YiMing
 * @Date: 2025-05-12 11:16:10
 * @LastEditors: liqingying
 * @LastEditTime: 2025-06-10 16:26:33
-->
<template>
  <div class="operation-btns">
    <n-tooltip trigger="hover">
      <template #trigger>
        <n-button text @click="messageToTop"><IconToTop></IconToTop></n-button>
      </template>
      置顶
    </n-tooltip>
    <EkrCopy class="copy-btn" :text="copyData.replace(/\n/gi, '</br>')" />
    <n-popconfirm
      placement="bottom"
      :show-arrow="false"
      :show-icon="false"
      class="edit-popconfirm-box"
      :show="showPopconfirm"
      @clickoutside="handleNegativeClick"
      content-style="width: 680px"
    >
      <template #trigger>
        <n-tooltip trigger="hover">
          <template #trigger>
            <n-button text @click="editQuestion" :class="{ 'edit-active': showPopconfirm }"
              ><IconNoteToolByNote></IconNoteToolByNote
            ></n-button>
          </template>
          编辑
        </n-tooltip>
      </template>
      <div class="edit-popconfirm-content">
        <n-input
          v-model:value="inputValue"
          type="textarea"
          @keydown="handleKeydown"
          ref="inputInstRef"
        />
        <p class="tip"><span>Shift+Enter 换行</span>Enter 确定</p>
      </div>
      <template #action>
        <div class="footer-btn">
          <n-button @click="handleNegativeClick">取消</n-button>
          <n-button type="primary" @click="handlePositiveClick">确定</n-button>
        </div>
      </template>
    </n-popconfirm>
  </div>
</template>
<script lang="ts" setup>
import { IconToTop, IconNoteToolByNote } from '@/icons'
import type { InputInst } from 'naive-ui'
import AgentApi from '@/api/agent/AgentApi'
import { gMessageError, gMessageSuccess, gMessageWarning } from '@/plugins/naiveMessage'

const props = defineProps({
  copyData: {
    type: String,
    default: '',
  },
  agentType: {
    type: String,
    default: '',
  },
  topQaListLength: {
    type: Number,
    default: 0,
  },
})

const emits = defineEmits(['handleSend', 'getTopMessageList'])

const showPopconfirm = ref(false)
const inputValue = ref('')
const inputInstRef = ref<InputInst | null>(null)

// 编辑
const editQuestion = () => {
  showPopconfirm.value = true
  inputValue.value = props.copyData.replace(/\n/gi, '</br>')
  inputInstRef.value?.focus()
}

// Shift+Enter
const handleKeydown = (e: any) => {
  if (e.shiftKey && e.key === 'Enter') {
    // 阻止默认行为，即不提交表单等
    e.preventDefault()
    // 在当前光标位置插入换行符
    const start = inputValue.value.length
    inputValue.value =
      inputValue.value.substring(0, e.target.selectionStart) +
      '\n' +
      inputValue.value.substring(e.target.selectionStart, start)
    // 移动光标到下一行开始的位置
    e.target.selectionStart = e.target.selectionEnd = start + 1
  } else if (e.key === 'Enter') {
    e.preventDefault()
    handlePositiveClick()
  }
}
// 编辑确定
const handlePositiveClick = () => {
  if (inputValue.value.trim() === '') {
    return
  } else {
    emits('handleSend', inputValue.value)
    showPopconfirm.value = false
  }
}
// 编辑取消
const handleNegativeClick = () => {
  showPopconfirm.value = false
}

// 置顶
const messageToTop = async () => {
  if (props.topQaListLength >= 6) {
    gMessageWarning({
      content: '最多置顶6个问题',
    })
    return
  }
  const [error, res] = await AgentApi.addTopMessage({
    messageText: props.copyData.replace(/\n/gi, '</br>'),
    agentType: props.agentType,
  })
  if (error) return
  if (res.code === 200) {
    gMessageSuccess({
      content: '置顶成功',
    })
    emits('getTopMessageList')
  } else {
    gMessageError({
      content: `置顶失败，${res.msg}` || '置顶失败',
    })
  }
}
</script>

<style lang="less" scoped>
@import '../styles/operationStyle.less';
.operation-btns {
  position: absolute;
  left: -85px;
  top: 24px;
  width: 85px;
  .n-button {
    font-size: 20px;
    color: #7e86a3;
    &:hover,
    &.edit-active {
      color: #4157ff;
    }
  }
  .copy-btn {
    font-size: 20px;
    color: #7e86a3;
    vertical-align: bottom;
    margin: 0 5px;
    &:hover {
      color: #4157ff;
    }
  }
}
</style>
<style lang="less">
.edit-popconfirm-box {
  background: #ffffff;
  --n-box-shadow: 0px 0px 12px 0px rgba(0, 0, 69, 0.18) !important;
  border-radius: 6px;
  border: 1px solid transparent;
  border-image: linear-gradient(0deg, #5688ff, #7257ff) 10 10;
}
</style>
