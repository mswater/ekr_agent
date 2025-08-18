<!--
 * @Description: 公司分析
 * @Author: Chen Fengtao
 * @Date: 2025-04-01 17:50:03
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 17:14:21
-->
<template>
  <div class="report-agent">
    <div :class="[{ 'hide-right': !isShow }, { 'show-left': isShowLeft && isShow }, 'left-side']">
      <QaContent
        ref="qaContentRef"
        :questionList="questionList"
        :helperData="helperData"
        :apiKey="apiKey"
        :chartsConfig="chartsConfig"
        :agent-type="agentStore.atSelectData[3]?.code"
        :searchKey="searchKey"
        @send="send"
        @save-success="refreshHistoryList"
      ></QaContent>
    </div>
    <RightSide v-if="isShow" :reasoning-data="reasoningData" :technology-data="inspirationData" />
  </div>
</template>

<script lang="ts" setup>
import { useAgentStore } from '@/stores/agent/index'
import { chartsConfig } from './config'
import { useAgentQa } from '../hooks/useAgentQa'
import LeftSide from '../components/left-side/index.vue'
import QaContent from '../components/QaContent.vue'
import RightSide from '../components/right-side/index.vue'

const agentStore = useAgentStore()
const props = defineProps({
  searchKey: {
    type: String,
    default: '',
  },
})
const helperData = ref({
  content: '我是“公司分析”小助手，能为您提供专业准确的企业专利分析报告！',
  tip: '',
  tags_title: '您可以说',
  tags: ['请帮我生成一份清华大学专利分析报告'],
})

const questionList = ref([])

const qaContentRef = ref()
const apiKey = computed(() => agentStore.apiKeys[agentStore.atSelectData[3]?.code]?.key || '') // 公司分析-正式
const agentName = agentStore.atSelectData[3]?.agentName

const { handleSendData, isShow, reasoningData, inspirationData } = useAgentQa(
  qaContentRef,
  3,
  chartsConfig,
  agentName
)

const send = (question: string) => {
  handleSendData({ q: question })
}

const leftSideRef = ref()
const isShowLeft = ref<boolean>()
const refreshHistoryList = () => {
  leftSideRef?.value.getConversationHistoryList()
}

watchEffect(() => {
  if (leftSideRef.value) {
    isShowLeft.value = leftSideRef.value.isExpand
  }
})

onMounted(() => {
  agentStore.getSysConfigList()
})
</script>

<style scoped lang="less">
.report-agent {
  height: 100%;
  display: flex;
  background: url('@/assets/images/agent/right-bj.png') no-repeat center;
  background-attachment: fixed;
  background-size: 100% 100%;
  min-height: 100%;
  background-position-x: 60px;
  .left-side {
    height: 100%;
    width: calc(100% - 380px);
    transition: width 0.3s;
    &.hide-right {
      width: 100%;
      transition: width 0.3s;
    }
    &.show-left {
      width: calc(100% - 380px - 292px);
      transition: width 0.3s;
    }
  }
}
</style>
