<!--
 * @Description: 区域分析
 * @Author: Chen Fengtao
 * @Date: 2025-04-01 17:50:03
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-21 17:26:16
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
        :agent-type="agentStore.atSelectData[2]?.code"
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
import QaContent from '../components/QaContent.vue'
import RightSide from '../components/right-side/index.vue'

const props = defineProps({
  searchKey: {
    type: String,
    default: '',
  },
})
const agentStore = useAgentStore()
const questionList = ref([])

const qaContentRef = ref()
// const apiKey = 'app-jABVGLytXqFPGmKogauzqCpa' //情报获取-正式
const apiKey = computed(() => agentStore.apiKeys[agentStore.atSelectData[2]?.code]?.key || '') //情报获取-正式

const agentName = agentStore.atSelectData[2]?.agentName

const { handleSendData, isShow, reasoningData, inspirationData } = useAgentQa(
  qaContentRef,
  2,
  chartsConfig,
  agentName
)

const helperData = ref({
  content: '我是“区域分析”小助手，能为您提供专业准确的区域分析报告！',
  tip: '',
  tags_title: '您可以说',
  tags: ['帮我生成一份北京市专利分析报告'],
})
const send = (question: string) => {
  handleSendData({
    q: question,
    inputs: {
      file: {
        type: 'document',
        transfer_method: 'local_file',
        url: '',
        upload_file_id: agentStore.apiKeys[agentStore.atSelectData[2]?.code]?.fileId || '',
      },
    },
  })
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
