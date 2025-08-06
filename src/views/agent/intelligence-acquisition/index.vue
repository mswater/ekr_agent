<!--
 * @Description: 情报获取智能体
 * @Author: Chen Fengtao
 * @Date: 2025-04-01 17:50:03
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-26 15:25:54
-->
<template>
  <div class="report-agent">
    <!-- 左侧列表(会话记录) -->
    <!-- <LeftSide
      ref="leftSideRef"
      :agent-type="agentStore.atSelectData[2].code"
      :agent-name="agentStore.atSelectData[2].agentName"
      @get-history="getHistory"
    ></LeftSide> -->
    <div :class="[{ 'hide-right': !isShow }, { 'show-left': isShowLeft && isShow }, 'left-side']">
      <QaContent
        ref="qaContentRef"
        :questionList="questionList"
        :helperData="helperData"
        :apiKey="apiKey"
        :chartsConfig="chartsConfig"
        :agent-type="agentStore.atSelectData[2].code"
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

const props = defineProps({
  searchKey: {
    type: String,
    default: '',
  },
})

const agentStore = useAgentStore()
const helperData = ref({
  content: '我是“情报获取”小助手，能为您提供专业准确的情报信息报告！',
  tip: '',
  tags: ['日报', '周报', '月报', '趋势动态', '舆情监测', '竞品分析'],
})

const questionList = ref([])

const qaContentRef = ref()
// const apiKey = 'app-jABVGLytXqFPGmKogauzqCpa' //情报获取-正式
const apiKey = computed(() => agentStore.apiKeys[agentStore.atSelectData[2].code]?.key || '') //情报获取-正式

const agentName = agentStore.atSelectData[2].agentName

const { handleSendData, isShow, reasoningData, inspirationData } = useAgentQa(
  qaContentRef,
  2,
  chartsConfig,
  agentName
)

const send = (question: string) => {
  console.log(agentStore.apiKeys[agentStore.atSelectData[2].code], 123)
  handleSendData({
    q: question,
    inputs: {
      file: {
        type: 'document',
        transfer_method: 'local_file',
        url: '',
        upload_file_id: agentStore.apiKeys[agentStore.atSelectData[2].code]?.fileId || '',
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
