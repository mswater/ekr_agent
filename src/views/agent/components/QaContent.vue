<!--
 * @Description: 问答内容
 * @Author: liqingying
 * @Date: 2025-04-01 19:39:52
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 14:42:41
-->
<template>
  <div class="qa-content">
    <n-tooltip trigger="hover" placement="right">
      <template #trigger>
        <n-button class="top-left-btn" text @click="goAgentIndex">
          <IconArrowLeftBlack></IconArrowLeftBlack>
        </n-button>
      </template>
      <span>返回智能体首页</span>
    </n-tooltip>

    <n-scrollbar ref="scrollbar" class="answer-scrollbar">
      <div class="inner">
        <Helper v-if="showHelper" :helperData="helperData" @update-helper="updateHelper"></Helper>
        <TopQa
          v-if="showTopQa"
          ref="topQaRef"
          :agent-type="agentType"
          @handle-send="handleSend"
        ></TopQa>
        <div class="content">
          <div class="qa-list">
            <div class="item" v-for="(item, index) in state.qList" :key="index">
              <!-- 用户 -->
              <div class="q-item" v-if="item.flag === 'user'">
                <div class="item-content-wrap">
                  <div class="item-content">
                    <p class="txt" v-html="item.question.replace(/\n/gi, '</br>')"></p>
                  </div>
                  <OperationBtns
                    :copy-data="item.question"
                    :agent-type="agentType"
                    :topQaListLength="topQaListLength"
                    @get-top-message-List="getTopMessageList"
                    @handle-send="handleSend"
                  ></OperationBtns>
                </div>
                <div class="avatar">
                  <n-avatar round :size="48" :src="head" />
                </div>
              </div>
              <!-- ai -->
              <div class="a-item" v-else-if="item.flag === 'ai'">
                <div class="avatar">
                  <n-avatar round :size="48" :src="aiHead" />
                </div>
                <div
                  class="loading"
                  v-if="index === state.qList.length - 1 && state.chatStatus === 'loading'"
                >
                  正在生成回答
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div
                  class="item-content-wrap"
                  :class="{ 'is-report': item.isReport, 'is-close': item.isClose }"
                  v-else
                >
                  <div
                    :id="`itemContent${index}`"
                    class="item-content"
                    :ref="(el: any) => (item.contentRef = el)"
                    :key="index"
                    :class="{ chart: item.questionInfo.answerType }"
                    :style="{
                      overflowY:
                        item?.toolbarRef && item?.toolbarRef?.isFullscreenFlag ? 'scroll' : 'unset',
                    }"
                  >
                    <n-scrollbar ref="aScrollbar" style="height: calc(100% - 40px)">
                      <div style="padding: 0 20px">
                        <!-- 调用接口展示 -->
                        <template v-if="!item.questionInfo.answerType">
                          <template v-for="(answer, index) in item.answerList" :key="index">
                            <!-- 标题 -->
                            <div
                              class="answer-text"
                              v-if="answer.type === 'title'"
                              v-renderMarkdown="answer?.content || ''"
                            ></div>
                            <!-- 正文 -->
                            <div
                              class="answer-text"
                              v-else-if="answer.type === 'text'"
                              v-renderMarkdown="answer?.content || ''"
                            ></div>
                            <!-- 图表组件 -->
                            <div class="component-wrap" v-else-if="answer.type === 'chart'">
                              <keep-alive>
                                <component
                                  :is="getCurrentComponent(answer.component)"
                                  v-bind="answer?.componentProps"
                                  :ref="(el:any) => answer.componentRef = el"
                                  @scrollToBottom="scrollToBottom"
                                />
                              </keep-alive>
                            </div>
                          </template>
                          <div
                            class="loading"
                            v-if="index === state.qList.length - 1 && state.chatStatus === 'begin'"
                          >
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                          <span class="stop-txt" v-else-if="!item.answerList.length">暂无内容</span>
                          <!-- iframe方式渲染 -->
                          <div class="iframe-wrap" v-if="item.url">
                            <iframe
                              height="10000px"
                              width="100%"
                              :src="item.url"
                              frameborder="0"
                              sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
                              allowfullscreen
                            ></iframe>
                          </div>
                          <!-- 组件方式渲染 -->
                          <div
                            class="component-wrap"
                            v-else-if="item.answerType && item.answerType === 'component'"
                          >
                            <keep-alive>
                              <component
                                :is="getCurrentComponent(item.answer)"
                                v-bind="item?.componentProps"
                                @scrollToBottom="scrollToBottom"
                              />
                            </keep-alive>
                          </div>
                        </template>
                        <!-- 假数据展示 -->
                        <template v-else>
                          <div
                            class="iframe-wrap"
                            v-if="
                              item.questionInfo.answerType &&
                              item.questionInfo.answerType === 'iframe'
                            "
                          >
                            <iframe
                              height="10000px"
                              width="100%"
                              :src="getIframeUrl(item.questionInfo.answer)"
                              frameborder="0"
                              sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
                              allowfullscreen
                            ></iframe>
                          </div>
                          <!-- 组件方式渲染 -->
                          <div
                            class="component-wrap"
                            v-else-if="
                              item.questionInfo.answerType &&
                              item.questionInfo.answerType === 'component'
                            "
                          >
                            <keep-alive>
                              <component
                                :is="getCurrentComponent(item.questionInfo.answer)"
                                v-bind="item?.questionInfo?.componentProps"
                                @scrollToBottom="scrollToBottom"
                              />
                            </keep-alive>
                          </div>
                          <span class="stop-txt" v-else>暂无内容</span>
                        </template>

                        <div class="btn-group">
                          <div class="right">
                            <template
                              v-if="
                                state.chatStatus === 'finish' &&
                                !item.isReport &&
                                item.answerList.length
                              "
                            >
                              <span @click="userFeedback = true">
                                <n-tooltip placement="top" trigger="hover">
                                  <template #trigger>
                                    <IconFeedback></IconFeedback>
                                  </template>
                                  <span>反馈</span>
                                </n-tooltip>
                              </span>
                              <EkrCopy :text="handleAnswerData(item.answerList)" />
                              <!-- <span>
                          <n-tooltip placement="top" trigger="hover">
                            <template #trigger>
                              <IconShare></IconShare>
                            </template>
                            <span>分享</span>
                          </n-tooltip>
                        </span>
                        <span>
                          <n-tooltip placement="top" trigger="hover">
                            <template #trigger>
                              <IconRefine></IconRefine>
                            </template>
                            <span>提炼</span>
                          </n-tooltip>
                        </span> -->
                            </template>
                            <span
                              v-if="
                                index === state.qList.length - 1 && state.chatStatus === 'finish'
                              "
                            >
                              <n-tooltip placement="top" trigger="hover">
                                <template #trigger>
                                  <IconRefresh @click="handleReAnswer(index)"></IconRefresh>
                                </template>
                                <span>重新回答</span>
                              </n-tooltip>
                            </span>
                          </div>
                        </div>
                      </div>
                    </n-scrollbar>
                    <div style="padding: 10px 20px 0">
                      <AnswerTopToolbar
                        v-if="state.chatStatus === 'finish' && item.isReport"
                        :answer-data="item"
                        :full-screen-ref="item.contentRef"
                        :agent-type="agentType"
                        :ref="(el: any) => (item.toolbarRef = el)"
                        @on-edit-report="(editUrl: string) => {
                        onEditReport(editUrl, item)
                        }"
                        @close-report="(val: boolean) => {
                        item.isClose = val
                      }"
                        @on-fullscreen="handleFullScreen(item)"
                      ></AnswerTopToolbar>
                    </div>
                    <div class="open-btn" v-if="item.isClose">
                      <n-button
                        text
                        @click="
                          () => {
                            item.isClose = false
                            item.toolbarRef.isClose = false
                          }
                        "
                      >
                        <n-icon size="20">
                          <IconArrowMore></IconArrowMore>
                        </n-icon>
                      </n-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </n-scrollbar>
    <div class="footer-input">
      <n-button
        v-if="
          agentStore.curSessionId &&
          !(state.chatStatus === 'loading' || state.chatStatus === 'begin')
        "
        class="new-btn"
        strong
        secondary
        @click="createNewSession"
      >
        <template #icon>
          <n-icon>
            <IconNewSession></IconNewSession>
          </n-icon>
        </template>
        新的对话
      </n-button>
      <BottomInputModule
        ref="bottomInputModuleRef"
        :askData="askData"
        :btnDisabled="state.chatStatus === 'loading' || state.chatStatus === 'begin'"
        :showStopBtn="state.chatStatus === 'loading' || state.chatStatus === 'begin'"
        @handleSend="handleSend"
        @handleStopAnswer="handleStopAnswer"
      />
    </div>
    <EkrDialog
      v-model:isShow="userFeedback"
      title="用户反馈"
      width="850px"
      :hasFooterButtons="false"
    >
      <Feedback @on-confirm="confirmFeedback" />
    </EkrDialog>
  </div>
  <EkrDialog
    v-model:isShow="isReportFullScreen"
    :title="' '"
    class="report-full-screen-dialog"
    to=".report-agent"
    :width="dialogWidth + 'px'"
    :height="dialogHeight + 'px'"
    :hasFooterButtons="false"
    :showClose="false"
  >
    <div class="report-dialog-content">
      <n-layout has-sider class="report-layout">
        <n-layout-sider
          collapse-mode="width"
          :collapsed-width="0"
          :width="230"
          :show-collapsed-content="false"
          show-trigger="arrow-circle"
          content-style="border-radius:20px 0 0 20px;"
          bordered
          class="report-layout-sider"
        >
          <div class="menu">目录</div>
          <template v-for="(answer, index) in fullScreenData.answerList" :key="index">
            <!-- 标题 -->
            <div
              class="answer-text"
              v-if="answer.type === 'title'"
              v-renderMarkdown="answer?.content || ''"
            ></div>
          </template>
        </n-layout-sider>
        <n-layout-content content-style="padding: 20px 30px;">
          <AnswerTopToolbar
            :showUnfold="false"
            :answer-list="fullScreenData.answerList"
            :agent-type="agentType"
            :ref="(el: any) => (fullScreenData.toolbarRef = el)"
            :isFullscreenFlag="true"
            @on-edit-report="(editUrl: string) => {
                        onEditReport(editUrl, fullScreenData)
                        }"
            :editUrl="fullScreenData.editUrl"
            @close-report="(val: boolean) => {
                        fullScreenData.isClose = val
                      }"
            @on-fullscreen="handleExitFullScreen"
          ></AnswerTopToolbar>
          <n-scrollbar ref="aScrollbar" style="height: calc(100% - 40px)">
            <!-- 调用接口展示 -->
            <template v-if="!fullScreenData.questionInfo?.answerType">
              <template v-for="(answer, index) in fullScreenData.answerList" :key="index">
                <!-- 标题 -->
                <div
                  class="answer-text"
                  v-if="answer.type === 'title'"
                  v-renderMarkdown="answer?.content || ''"
                ></div>
                <!-- 正文 -->
                <div
                  class="answer-text"
                  v-else-if="answer.type === 'text'"
                  v-renderMarkdown="answer?.content || ''"
                ></div>
                <!-- 图表组件 -->
                <div class="component-wrap" v-else-if="answer.type === 'chart'">
                  <keep-alive>
                    <component
                      :is="getCurrentComponent(answer.component)"
                      v-bind="answer?.componentProps"
                      :ref="(el:any) => answer.componentRef = el"
                      @scrollToBottom="scrollToBottom"
                    />
                  </keep-alive>
                </div>
              </template>
              <!-- iframe方式渲染 -->
              <div class="iframe-wrap" v-if="fullScreenData.url">
                <iframe
                  height="10000px"
                  width="100%"
                  :src="fullScreenData.url"
                  frameborder="0"
                  sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
                  allowfullscreen
                ></iframe>
              </div>
              <!-- 组件方式渲染 -->
              <div
                class="component-wrap"
                v-else-if="fullScreenData.answerType && fullScreenData.answerType === 'component'"
              >
                <keep-alive>
                  <component
                    :is="getCurrentComponent(fullScreenData.answer)"
                    v-bind="fullScreenData?.componentProps"
                    @scrollToBottom="scrollToBottom"
                  />
                </keep-alive>
              </div>
            </template>
          </n-scrollbar>
        </n-layout-content>
      </n-layout>
    </div>
  </EkrDialog>
</template>

<script lang="ts" setup>
import KcQaApi from '@/api/kc-qa/KcQaApi'
import head from '@/assets/images/fusion-report/img-head.webp'
import aiHead from '@/assets/images/fusion-report/img-headAI.webp'
import {
  IconArrowMore,
  IconFeedback,
  IconNewSession,
  IconRefresh,
  IconArrowLeftBlack,
} from '@/icons'
import { gMessageSuccess, gMessageWarning } from '@/plugins/naiveMessage'
import { useCommonStore } from '@/stores/common'
import { removeHtmlTag, uuid } from '@/utils'
// import PreviewReport from '@/views/personal-center/my-report-old/panorama-report/preview.vue'
import { NAvatar, NScrollbar } from 'naive-ui'
// import TotalApply from '../charts/TotalApply.vue'
// import TechnicalDisclosureDetail from '../technical-disclosure/TechnicalDisclosureDetail.vue'
import AgentApi from '@/api/agent/AgentApi'
import { useAgentStore } from '@/stores/agent/index'
import { decrypt } from '@/utils/smCrypto'
import AnswerTopToolbar from './AnswerTopToolbar.vue'
import BottomInputModule from './BottomInputModule.vue'
import Helper from './Helper.vue'
import OperationBtns from './OperationBtns.vue'
import TopQa from './TopQa.vue'
import Feedback from './Feedback.vue'

const props = defineProps({
  questionList: {
    type: Array,
    default: () => [] as any[],
  },
  helperData: {
    type: Object,
    default: () => ({} as any),
  },
  apiKey: {
    type: String,
    default: '',
  },
  chartsConfig: {
    type: Array as () => any[],
    default: () => [] as any[],
  },
  agentType: {
    type: String,
    default: '',
  },
  searchKey: {
    type: String,
    default: '',
  },
})
const isReportFullScreen = ref(false)
const commonStore = useCommonStore()
const agentStore = useAgentStore()
const dialogWidth = ref(0)
const dialogHeight = ref(0)
window.innerWidth <= 1200
  ? (dialogWidth.value = 1200)
  : (dialogWidth.value = window.innerWidth - 84)
dialogHeight.value = window.innerHeight - 40
const fullScreenData = ref()
// 存放组件映射表，用于动态渲染组件内容
/* const componentsMap = [
  {
    name: 'TechnicalDisclosureDetail',
    component: TechnicalDisclosureDetail,
  },
  {
    name: 'PreviewReport',
    component: PreviewReport,
  },
  {
    name: 'TotalApply',
    component: TotalApply,
  },
]
 */
// 动态获取组件内容
const getCurrentComponent = computed(() => {
  /* return (name: string) => {
    const com = componentsMap.find(item => item.name === name)
    return com ? com.component : null
  } */
  return (type: string) => props.chartsConfig.find((item: any) => item.type === type)?.component
})

/**
 * 获取带有唯一标识符的iframe URL
 *
 * @param url iframe的基础URL
 * @returns 带有唯一标识符的iframe URL
 */
const getIframeUrl = computed(() => {
  return (url: string) => {
    return `${url}&uuid=${uuid()}`
  }
})
const router = useRouter()
const route = useRoute()
const emits = defineEmits(['send', 'getTopQaList', 'save-success'])
const showHelper = ref(true)
const showTopQa = ref(true)
if (route.path === '/agent/qa') {
  showHelper.value = false
  showTopQa.value = false
}
const scrollbar = ref<InstanceType<typeof NScrollbar> | null>(null)
const curHelper = ref('')
const state = reactive({
  question: '',
  answer: '',
  presetAskData: {},
  chatStatus: 'init',
  qList: [] as any,
  scrollHeight: 0 as any, // GPT滚动条位置
})
const askData = ref('')
const userFeedback = ref(false)

const handleSend = (q: string) => {
  if (!q.trim()) {
    gMessageWarning({
      content: '请输入您的问题！',
    })
    return
  }

  emits('send', q)

  state.chatStatus = 'loading'
  state.qList.push({
    flag: 'user',
    question: q,
    answer: '',
    type: curHelper.value,
  })
  state.qList.push({
    flag: 'ai',
    question: q,
    answer: '',
    type: curHelper.value,
    questionInfo: props.questionList.find((item: any) => item.question === q) || {},
    answerList: [],
    isReport: false, // 是否是报告，显示报告下载编辑按钮
    editUrl: '', // 报告编辑地址
    isClose: false, // 报告是否收起
    reportId: '',
    fileId: '',
  })

  scrollToBottom()
}

const handleAnswerData = (data: any[]) => {
  let str = ''
  data.forEach((item: any) => {
    if (item.type === 'title') {
      str += removeHtmlTag(item.content)
    } else if (item.type === 'text') {
      str += removeHtmlTag(item.content)
    }
  })
  return str
}

// 创建新的对话
const createNewSession = () => {
  agentStore.curSessionId = ''
  Object.assign(state, {
    question: '',
    answer: '',
    presetAskData: {},
    chatStatus: 'init',
    qList: [] as any,
    scrollHeight: 0 as any, // GPT滚动条位置
  })
  gMessageSuccess({
    content: '新建对话成功！',
  })
}

// 编辑报告成功回调
const onEditReport = (editUrl: any, item: any) => {
  item.editUrl = editUrl
}

const getAnswer = () => {
  setTimeout(() => {
    state.chatStatus = 'finish'
  }, 1000)
}

const handleReAnswer = (index: number) => {
  console.log(state.qList)
  emits('send', state.qList[index].question)
  state.chatStatus = 'loading'
  state.qList[index].answerList = []
}
const goAgentIndex = () => {
  if (route.path === '/agent/qa') {
    window.location.reload()
  } else {
    router.push('/agent')
  }
}
// 保存历史信息
const saveHistoryRecode = async () => {
  // API 保存历史问题
  console.log('state.qList', state.qList)
  const chatData = state.qList.length > 0 ? state.qList[state.qList.length - 1] : ({} as any)
  console.log('chatData', chatData)
  const answerList = chatData.answerList.map((item: any) => {
    if (item.type === 'chart') {
      return {
        component: item.component,
        componentProps: item.componentProps,
        type: item.type,
      }
    } else {
      return {
        ...item,
      }
    }
  })
  const data = {
    category: props.agentType,
    question: chatData.question,
    sessionId: agentStore.curSessionId,
    answer: answerList ? JSON.stringify(answerList) : '',
    searchQuesionsJson: JSON.stringify({
      questionInfo: chatData.questionInfo,
      isReport: chatData.isReport,
      editUrl: chatData.editUrl,
      isClose: chatData.isClose,
      reportId: chatData.reportId,
      fileId: chatData.fileId,
    }),
  }
  console.log('data', data)
  // const params = dealParamsDelNullUndefined(data)
  const [error, res] = await KcQaApi.saveHistoryQuestion(data)
  if (error) return
  if (res.code === 200) {
    console.log('保存成功')
    if (state.qList.length === 2) {
      emits('save-success')
    }
  }
}

const showHistory = (data: any[]) => {
  console.log('历史记录', data)
  state.qList = []
  data?.forEach((item: any) => {
    const searchQuesionsJson = JSON.parse(item?.searchQuesionsJson || '{}')
    state.qList.push({
      flag: 'user',
      question: item.question || '',
      answer: '',
    })
    state.qList.push({
      flag: 'ai',
      question: item.question || '',
      answer: '',
      answerList: item.answer ? JSON.parse(item.answer) : [],
      questionInfo: searchQuesionsJson.questionInfo || {},
      isReport: searchQuesionsJson.isReport || false,
      editUrl: searchQuesionsJson.editUrl || '',
      isClose: searchQuesionsJson.isClose || false,
      reportId: searchQuesionsJson.reportId || '',
      fileId: searchQuesionsJson.fileId || '',
    })
  })
}

// 停止回答
const handleStopAnswer = async () => {
  commonStore.stopAi = true
  state.chatStatus = 'finish'
  /* const [error, res] =  */ await AgentApi.stopChatMessage({
    taskId: agentStore.curSessionId,
    user: agentStore.agentUser,
    apiKey: props.apiKey,
  })
  saveHistoryRecode()
}

const bottomInputModuleRef = ref()
const updateHelper = (data: any) => {
  bottomInputModuleRef.value.changeInputVal(data)
}

const scrollToBottom = () => {
  const scrollbarDom = scrollbar.value?.scrollbarInstRef?.containerRef as any
  const scrollHeight = scrollbarDom?.scrollHeight + scrollbarDom?.offsetHeight
  state.scrollHeight = scrollHeight
}

// 获取置顶列表
const topQaRef = ref()
const getTopMessageList = () => {
  topQaRef.value.getTopQaList()
}
const topQaListLength = computed(() => {
  return topQaRef.value?.topQaList?.length || 0
})

const confirmFeedback = (data: boolean) => {
  userFeedback.value = data
}

const handleFullScreen = (item: any) => {
  isReportFullScreen.value = true
  fullScreenData.value = item
  console.log('fullScreenData', fullScreenData.value.answerList)
}

const handleExitFullScreen = () => {
  isReportFullScreen.value = false
  fullScreenData.value = {}
}

watch(
  () => state.scrollHeight,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      // 滚动条置底
      nextTick(() => {
        scrollbar.value?.scrollTo({ top: state.scrollHeight, behavior: 'smooth' })
      })
    }
  }
)
watch(
  () => agentStore.changedLeftSession,
  newVal => {
    if (newVal) {
      nextTick(async () => {
        const [error, res] = await KcQaApi.getListQuestionHistoryBySessionId({
          sessionId: agentStore.curSessionId,
        })
        if (error) return

        if (res.code === 200) {
          scrollToBottom()
          showHistory(res.data)
          state.chatStatus = 'finish'
        }
      })
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (route.query.searchKey || props.searchKey) {
    const curSearchKey = decrypt(route.query.searchKey as string) || props.searchKey
    handleSend(curSearchKey)
  }
})
defineExpose({
  getAnswer,
  state,
  scrollToBottom,
  saveHistoryRecode,
  showHistory,
})
</script>

<style lang="less" scoped>
.qa-content {
  padding: 60px 20px 0;
  height: 100%;
  position: relative;
  .top-left-btn {
    position: absolute;
    top: 26px;
    left: 20px;
    font-size: 26px;
    color: #333333;
  }
  :deep(.answer-scrollbar) {
    height: calc(100vh - 300px);
  }
  .inner {
    margin: 0 auto;
    max-width: 1010px;
    .content {
      width: 100%;
      margin: 0 auto;
      padding-top: 30px;
      .qa-list {
        .item {
          width: 100%;
          margin-bottom: 30px;
          .q-item,
          .a-item {
            display: flex;
            .avatar {
              width: 48px;
            }
            .item-content-wrap {
              max-width: calc(100% - 155px);
              padding-top: 10px;
              position: relative;
              &.chart {
                width: 100%;
              }
              .item-content {
                border-radius: 30px;
                padding: 12px 20px;
                line-height: 28px;
                border: 1px solid #ffffff;
                font-size: 16px;
                text-align: justify;
                word-break: break-all;
                .expand {
                  display: flex;
                  align-items: center;
                  margin-bottom: 10px;
                  width: fit-content;
                  padding: 7px 14px;
                  border-radius: 10px;
                  background: #f5f5f5;
                  user-select: none;
                  cursor: pointer;
                  &:hover {
                    background: #ededed;
                  }
                  .prefix {
                    margin-right: 5px;
                  }
                  .suffix {
                    margin-left: 5px;
                  }
                }
                :deep(.markdown-content) {
                  ul li {
                    line-height: 28px;
                  }
                  p {
                    text-indent: 2em;
                    margin-bottom: 5px;
                  }
                  h2,
                  h3,
                  h4,
                  h5,
                  h6 {
                    margin: 0px 0 0px 0;
                  }
                  h2 {
                    font-size: 18px;
                    margin-top: 16px;
                  }
                  h3 {
                    font-size: 16px;
                  }
                  h4 {
                    font-size: 14px;
                  }
                }
              }
            }
          }
          .q-item {
            justify-content: flex-end;
            .avatar {
              margin-left: 15px;
            }
            .item-content {
              border-top-right-radius: 0px !important;
              // background: linear-gradient(90deg, #5960fe 0%, #4264ff 99%);
              background: linear-gradient(90deg, #0052d9 0%, #608ad8 100%);
              box-shadow: 0px 5px 15px 0px rgba(92, 92, 92, 0.05);
              color: #ffffff;
            }
            .operation-btns {
              display: none;
            }
            &:hover {
              .operation-btns {
                display: block;
              }
            }
          }
          .a-item {
            .item-content-wrap.is-report {
              width: 100%;
              &.is-close {
                .item-content {
                  height: 400px;
                  position: relative;
                  .open-btn {
                    position: absolute;
                    width: 100%;
                    height: 120px;
                    left: 0;
                    bottom: 0;
                    background: linear-gradient(180deg, rgba(247, 248, 252, 0), #f7f8fc);
                    text-align: center;
                    padding-top: 80px;
                  }
                }
              }
            }
            .avatar {
              margin-right: 15px;
            }
            .item-content {
              border-top-left-radius: 0px !important;
              background: #ffffff;
              box-shadow: 0px 5px 14px 0px rgba(1, 0, 71, 0.12);
              color: #111111;
              min-width: 250px;
              overflow: hidden;
              padding-left: 0 !important;
              padding-right: 0 !important;
              &.chart {
                padding: 0 !important;
              }
              .iframe-wrap {
                width: calc(100% + 12px);
              }
            }
            .loading {
              padding-top: 25px;
              span {
                display: inline-block;
                width: 4px;
                height: 4px;
                margin-left: 4px;
                border-radius: 100%;
                opacity: 0;
                animation: ball-fall 1s ease-in-out infinite;
                background-color: @text-color-grey;
                &:nth-child(1) {
                  animation-delay: -0.2s;
                }
                &:nth-child(2) {
                  animation-delay: -0.1s;
                }
                &:nth-child(3) {
                  animation-delay: 0;
                }
              }
            }
            .btn-group {
              width: 100%;
              // height: 40px;
              // padding: 0 30px;
              margin-top: 10px;
              .right {
                float: right;
                :deep(.icon) {
                  font-size: 16px;
                  cursor: pointer;
                  margin-left: 10px;
                  color: #8a8f99;
                  &:hover {
                    color: #0052d9;
                  }
                }
              }
            }
            .recommend-q {
              margin-top: 20px;
              .tit {
                padding-left: 10px;
                color: #748095;
                margin-bottom: 10px;
              }
              ul {
                padding: 0 10px;
                li {
                  margin-bottom: 6px;
                  & > span {
                    display: inline-block;
                    background: #ffffff;
                    border-radius: 16px;
                    padding: 5px 15px;
                    cursor: pointer;
                    &:hover {
                      color: #0052d9;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  .footer-input {
    margin: 0 auto;
    max-width: 1010px;
    // position: absolute;
    // bottom: 0;
    position: relative;
    .new-btn {
      width: 112px;
      height: 28px;
      position: absolute;
      top: 5px;
      left: 50%;
      transform: translateX(-50%);
      background-color: transparent;
      color: #4344e7;
      border-radius: 8px;
      z-index: 9;
      &:hover {
        background-color: #eef5ff;
      }
    }
  }
}

@keyframes ball-fall {
  0% {
    opacity: 0;
    transform: translateY(-100%);
  }

  10% {
    opacity: 0.5;
  }

  20% {
    opacity: 1;
    transform: translateY(0);
  }

  80% {
    opacity: 1;
    transform: translateY(0);
  }

  90% {
    opacity: 0.5;
  }

  100% {
    opacity: 0;
    transform: translateY(100%);
  }
}
</style>
<style lang="less">
.n-modal.report-full-screen-dialog {
  // margin-top: 90px;
  position: fixed;
  top: 10px;
  left: 74px;
  bottom: 10px;
  right: 10px;
  border-radius: 20px;
  .n-card-header {
    padding: 0;
    .n-card-header__extra {
      .n-button {
        font-size: 14px;
        color: #2080f0;
        &:hover {
          color: #2080f0;
        }
      }
    }
  }
  .n-card__content {
    padding: 0;
  }
  .report-dialog-content {
    height: calc(100vh - 40px);
    .report-layout {
      height: 100%;
      border-radius: 20px 0 0 20px;
      .n-layout {
        height: auto;
      }
      .report-layout-sider {
        padding: 10px 15px;
        background: #f7faff;
        .n-layout-toggle-button {
          top: 30px;
          background-color: #5760fe;
          color: #ffffff;
        }
        .menu {
          position: relative;
          font-size: 18px;
          color: #333333;
          font-weight: bold;
          padding: 10px 0 8px 13px;
          &:before {
            content: '';
            position: absolute;
            left: 0;
            top: 16px;
            width: 3px;
            height: 16px;
            background: #5760fe;
          }
        }
        .markdown-content h1,
        .markdown-content h2,
        .markdown-content h3,
        .markdown-content h4,
        .markdown-content h5,
        .markdown-content h6 {
          font-size: 14px;
        }
        .markdown-content h3 {
          text-indent: 1em;
          font-weight: normal;
        }
        .markdown-content h4 {
          text-indent: 2em;
          font-weight: normal;
        }
      }
    }
  }
}
</style>
