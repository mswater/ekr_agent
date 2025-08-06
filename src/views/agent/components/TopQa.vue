<!--
 * @Description: 置顶问答
 * @Author: liqingying
 * @Date: 2025-05-06 17:25:34
 * @LastEditors: Xie YiMing
 * @LastEditTime: 2025-07-18 09:28:28
-->
<template>
  <div class="top-qa" v-if="topQaList.length > 0">
    <div class="top-qa__title"><IconTopQa></IconTopQa>置顶问答</div>
    <div class="top-qa__content">
      <n-space :size="[8, 10]">
        <div class="top-qa__item" v-for="item in topQaList" :key="item.id">
          <div class="top-qa__item-text">
            <n-ellipsis style="max-width: 238px">
              <span @click="sendQuestion(item.messageText)"
                >{{ removeHtmlTag(item.messageText) }}
              </span>
              <template #tooltip>
                <div style="max-width: 380px" v-html="item.messageText"></div>
              </template>
            </n-ellipsis>
            <IconArrowsLeft style="min-width: 20px"></IconArrowsLeft>
          </div>
          <n-tooltip placement="right" trigger="hover">
            <template #trigger>
              <IconNoTop class="no-top" @click="cancelTop(item.id)"></IconNoTop>
            </template>
            <span>取消置顶</span>
          </n-tooltip>
        </div>
      </n-space>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IconTopQa, IconNoTop, IconArrowsLeft } from '@/icons'
import AgentApi from '@/api/agent/AgentApi'
import { gMessageError, gMessageSuccess } from '@/plugins/naiveMessage'
import { removeHtmlTag } from '@/utils'

const props = defineProps({
  agentType: {
    type: String,
    default: '',
  },
})
const topQaList = ref([]) as any
const emits = defineEmits(['handleSend'])

// 获取置顶问题list
const getTopQaList = async () => {
  const [error, res] = await AgentApi.getTopMessageList({
    agentType: props.agentType,
  })
  if (!error && res.data) {
    topQaList.value = res.data
  }
}

// 取消置顶
const cancelTop = async (id: string) => {
  const [error, res] = await AgentApi.delTopMessage({ id: id })
  if (error) return
  if (res.code === 200) {
    gMessageSuccess({
      content: '已成功取消置顶',
    })
    getTopQaList()
  } else {
    gMessageError({
      content: res.msg || '取消置顶失败',
    })
  }
}
// 提问
const sendQuestion = (q: string) => {
  emits('handleSend', q)
}

onMounted(() => {
  if (props.agentType !== '') {
    getTopQaList()
  }
})

defineExpose({ getTopQaList, topQaList })
</script>

<style lang="less" scoped>
.top-qa {
  padding: 30px 0;
  .top-qa__title {
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 10px;
    .icon {
      color: #7a36fc;
      margin-right: 4px;
      font-size: 20px;
    }
  }
  .top-qa__content {
    display: flex;
    flex-wrap: wrap;
    .top-qa__item {
      height: 38px;
      width: 320px;
      background: #ffffff;
      border-radius: 4px;
      border: 1px solid #d7dde2;
      color: #616887;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .top-qa__item-text {
        min-width: 260px;
        cursor: pointer;
      }
      & > span {
        cursor: pointer;
      }
      .no-top {
        margin-left: 20px;
        display: none;
        min-width: 14px;
        cursor: pointer;
      }
      &:hover {
        border: 1px solid #4563ff;
        color: #0530ff;
        .no-top {
          display: inline;
        }
      }
    }
  }
}
</style>
