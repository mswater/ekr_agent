<template>
  <div class="full-library-qa">
    <n-tooltip trigger="hover" placement="right">
      <template #trigger>
        <n-button class="top-left-btn" text @click="refreshPage">
          <IconArrowLeftBlack></IconArrowLeftBlack>
        </n-button>
      </template>
      <span>返回智能体首页</span>
    </n-tooltip>
    <div
      class="left-part"
      :style="{
        width: '100%',
      }"
    >
      <!-- :style="{
        width: isOpenRight ? 'calc(100% - 370px)' : '100%',
      }" -->
      <n-scrollbar ref="scrollbar" class="answer-scrollbar">
        <div class="content">
          <div class="qa-list">
            <div class="item" v-for="(item, index) in state.qList" :key="index">
              <!-- 用户 -->
              <div class="q-item" v-if="item.flag === 'user'">
                <div class="item-content-wrap">
                  <div class="item-content">
                    <p class="txt" v-html="item.question"></p>
                  </div>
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
                  :class="{ chart: showChart.includes(item.type) }"
                  v-else
                >
                  <div
                    :id="`itemContent${index}`"
                    class="item-content"
                    ref="itemContent"
                    :key="index"
                  >
                    <div class="think" v-if="item.think">
                      <div class="expand" @click="item.isExpand = !item.isExpand">
                        <IconAtlas class="prefix" />
                        <span>{{ item.isThinkFinished ? '思考推理过程' : '思考中...' }}</span>
                        <IconArrowTopBoldBig
                          class="suffix"
                          :style="{ transform: item.isExpand ? 'rotate(0deg)' : 'rotate(180deg)' }"
                        />
                      </div>
                      <p
                        class="content-answer deep-seek-r1"
                        v-if="!item.isExpand"
                        v-renderMarkdown="item.think"
                      ></p>
                    </div>

                    <p
                      class="txt"
                      v-renderMarkdown="item.answer"
                      @click="onAnswer($event, item)"
                      v-else-if="item.answer"
                    ></p>
                    <span class="stop-txt" v-else-if="!item.think">暂无内容</span>
                  </div>
                  <div class="btn-group">
                    <div class="left">
                      <template v-if="index === state.qList.length - 1">
                        <!-- <n-button
                          v-if="state.chatStatus === 'loading' || state.chatStatus === 'begin'"
                          text
                          color="#608ad8"
                          @click="handleStopAnswer()"
                        >
                          <template #icon>
                            <IconCloseBold></IconCloseBold>
                          </template>
                          停止输出
                        </n-button> -->
                        <n-button
                          v-if="state.chatStatus === 'finish'"
                          text
                          color="#608ad8"
                          @click="handleReAnswer()"
                        >
                          <template #icon>
                            <IconRefresh></IconRefresh>
                          </template>
                          重新回答
                        </n-button>
                      </template>
                    </div>
                    <div class="right">
                      <template
                        v-if="
                          state.chatStatus === 'finish' &&
                          (item.answer || showChart.includes(item.type))
                        "
                      >
                        <EkrCopy
                          :text="removeHtmlTag(item.answer)"
                          v-if="!showChart.includes(item.type)"
                        />
                        <EkrAddMaterialGpt
                          type="文字"
                          source="智能问答"
                          :content="item.answer"
                          v-if="item.answer"
                        />
                        <EkrQaDownload
                          :data="item"
                          :itemContentId="`itemContent${index}`"
                        ></EkrQaDownload>
                        <EkrQaPraise
                          :data="item"
                          :curSessionId="curSessionId[qAType]"
                        ></EkrQaPraise>
                      </template>
                    </div>
                  </div>
                  <div
                    class="recommend-q"
                    v-if="
                      index === state.qList.length - 1 &&
                      state.chatStatus === 'finish' &&
                      moreQuestionList.length
                    "
                  >
                    <div class="tit">您可以继续问我：</div>
                    <ul>
                      <li v-for="q in moreQuestionList" :key="q">
                        <span @click="updateQ(q.title)">{{ q.title }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </n-scrollbar>
      <div class="footer">
        <div class="qa-input">
          <BottomInputModule
            :btnDisabled="state.chatStatus === 'loading' || state.chatStatus === 'begin'"
            :showStopBtn="state.chatStatus === 'loading' || state.chatStatus === 'begin'"
            @handleSend="handleQuestions"
            @handleStopAnswer="handleStopAnswer"
          />
        </div>
      </div>
      <!-- <n-button
        class="right-btn"
        v-if="!isOpenRight && referencesList.length"
        @click="isOpenRight = true"
      >
        <img :src="ReferencesIcon" alt="" />
        知识溯源
      </n-button> -->
    </div>
    <!-- 参考文献 -->
    <div
      class="right-part"
      :style="{
        marginRight: '-370px',
        opacity: '0',
      }"
    >
      <!-- :style="{
        marginRight: isOpenRight ? '0' : '-370px',
        opacity: isOpenRight ? '1' : '0',
      }" -->
      <div class="title">
        <div class="text">
          <img :src="ReferencesIcon" alt="" />
          <span>知识溯源</span>
        </div>
        <n-button text @click="isOpenRight = false">
          <IconCloseBold></IconCloseBold>
        </n-button>
      </div>
      <n-scrollbar ref="referencesScrollbarRef" style="height: calc(100vh - 61px)">
        <div class="references" v-loading="{ show: referencesLoading, description: false }">
          <ul v-if="referencesList.length">
            <li
              :class="[item?.ans?.filename, { active: item?.ans?.filename === curReferences }]"
              v-for="(item, index) in referencesList"
              :key="item"
            >
              <div class="tit">
                <div class="text">
                  <!-- <span class="no">{{ index + 1 }}、</span> -->
                  <n-ellipsis>
                    <IconFlieTitleFill></IconFlieTitleFill>
                    <!-- 篇名： -->
                    <a
                      :href="item?.meta?.metadataObj?.TI.url || 'javascript:;'"
                      :target="item?.meta?.metadataObj?.TI.url ? '_blank' : '_self'"
                      v-html="item?.meta?.metadataObj?.TI.value"
                    ></a>
                    <template #tooltip>
                      <span>{{ item?.ans?.title }}</span>
                    </template>
                  </n-ellipsis>
                </div>
                <div class="icon-btns">
                  <EkrOperateRead :rowData="item.meta"></EkrOperateRead>
                  <!-- <n-tooltip trigger="hover">
                    <template #trigger>
                      <n-button text @click="handleSingleQa(item)">
                        <IconQA></IconQA>
                      </n-button>
                    </template>
                    单篇问答
                  </n-tooltip>
                  <n-tooltip trigger="hover">
                    <template #trigger>
                      <n-button text @click="addToTopic(item)">
                        <IconCirclePlus></IconCirclePlus>
                      </n-button>
                    </template>
                    添加至专题
                  </n-tooltip> -->
                  <n-tooltip trigger="hover">
                    <template #trigger>
                      <n-button text @click="delItem(index)">
                        <IconDelete></IconDelete>
                      </n-button>
                    </template>
                    删除
                  </n-tooltip>
                </div>
              </div>
              <div class="attr">
                <IconAuthorStudy
                  :class="{ hide: !item?.meta?.metadataObj?.AU.value }"
                ></IconAuthorStudy>
                <n-ellipsis class="author" v-if="item?.meta?.metadataObj?.AU.value">
                  <span>{{ item?.meta?.metadataObj?.AU.value }}</span>
                  <template #tooltip>
                    <span>{{ item?.meta?.metadataObj?.AU.value }}</span>
                  </template>
                </n-ellipsis>
                <span v-if="item?.meta?.metadataObj?.DB.value">{{
                  item?.meta?.metadataObj?.DB.value
                }}</span>
                <span v-if="item?.meta?.metadataObj?.PT.value">{{
                  item?.meta?.metadataObj?.PT.value
                }}</span>
              </div>
              <!-- <div class="chapter">
                <n-ellipsis>
                  <IconList></IconList>
                  <span>章节：低空空域规章节：低空空域规划研究现状与展望划研究现状与展望</span>
                  <template #tooltip>
                    <span>章节：低空空域规划研究现状与展望</span>
                  </template>
                </n-ellipsis>
              </div> -->
              <div class="abstract" v-if="item?.ans?.full_text">
                <n-ellipsis expand-trigger="click" line-clamp="2" :tooltip="false">
                  {{ item?.ans?.full_text }}
                </n-ellipsis>
              </div>
            </li>
          </ul>
          <EkrEmptyList v-else style="margin-top: 120px" :loading="referencesLoading">
          </EkrEmptyList>
        </div>
      </n-scrollbar>
    </div>
  </div>
</template>
<script lang="ts" setup>
import KcQaApi from '@/api/kc-qa/KcQaApi'
import { omitBy } from 'lodash-es'
import type { NScrollbar } from 'naive-ui'
import {
  IconCloseBold,
  IconRefresh,
  IconFlieTitleFill,
  IconDelete,
  IconAuthorStudy,
  IconArrowTopBoldBig,
  IconAtlas,
  IconArrowLeftBlack,
} from '@/icons'
import aiHead from '@/assets/images/fusion-report/img-headAI.webp'
import head from '@/assets/images/fusion-report/img-head.webp'
import ReferencesIcon from '@/assets/images/fusion-report/ckwx.png'
import { fetchEventGpt } from '@/hooks/useGpt'
import { removeHtmlTag, uuid } from '@/utils'
import { gMessageWarning } from '@/plugins/naiveMessage'
import { hideReferences, showChart, isPrompt } from './constant'
import { useKcQaStore } from '@/stores/agent/kc-qa-store'
import { useCommonStore } from '@/stores/common'
import { useAiAskStore } from '@/stores/fusion-report/ai-ask-store'
import BottomInputModule from '@/views/agent/components/BottomInputModule.vue'
import { useAgentStore } from '@/stores/agent'

const commonStore = useCommonStore()
const kcQaStore = useKcQaStore()
const aiAskStore = useAiAskStore()
const agentStore = useAgentStore()
const { qAType, curSessionId, curHelper, curHelperData } = storeToRefs(kcQaStore)
const scrollbar = ref<InstanceType<typeof NScrollbar> | null>(null)
const itemContent = ref(null)
const state = reactive({
  question: '',
  answer: '',
  chatStatus: 'init',
  qList: [] as any,
  scrollHeight: 0 as any, // GPT滚动条位置
})
const props = defineProps({
  searchKey: {
    type: String,
    default: '',
  },
})

// 获取参考文献
const isOpenRight = ref(false)
const referencesLoading = ref(false)
const referencesList = ref<any[]>([])
const curReferences = ref('')
const getPaperRecall = async () => {
  referencesLoading.value = true
  isOpenRight.value = true
  const [error, res] = await KcQaApi.getPaperRecall({
    sentence: state.question,
    // year: ""
  })
  referencesLoading.value = false
  if (!error && res.code === 200) {
    referencesList.value = res.data
    referencesList.value.forEach((item: any) => {
      item.meta.metadataObj = {}
      item.meta.metadata.forEach((item1: any) => {
        item.meta.metadataObj[item1.name] = item1
      })
    })
  }
}
// 答案打标
const dataTracing = async () => {
  const [error, res] = await KcQaApi.dataTracing({
    answer: state.qList[state.qList.length - 1].answer,
    target: referencesList.value.map((item: any) => item.ans),
    markerJumping: 0,
  })
  if (!error && Number(res.code) === 200) {
    state.qList[state.qList.length - 1].answer =
      res.ans?.answer || state.qList[state.qList.length - 1].answer
    state.qList[state.qList.length - 1].referencesList = referencesList.value
  }
  saveHistoryRecode()
}
// 问答入参数据
const handleDealData = (type: string) => {
  const fullTextArr = referencesList.value.map(item => {
    return item?.ans?.full_text || ''
  })
  const chatData = state.qList.length > 0 ? state.qList[state.qList.length - 1] : ({} as any)
  const qListRes = state.qList.filter(
    (item: any) => item.flag === 'ai' && (!item.type || !showChart.includes(item.type))
  )
  const qListSlice = qListRes.length > 4 ? state.qList.slice(state.qList.length - 4) : qListRes
  const messages = [] as any[]
  qListSlice.forEach((item: any, index: number) => {
    if (qListSlice.length === index + 1) {
      messages.push({
        role: 'user',
        content:
          !item.type || isPrompt.includes(item.type) ? item.question : item.templateQ[0] || '',
      })
    } else {
      messages.push({
        role: 'user',
        content:
          !item.type || isPrompt.includes(item.type) ? item.question : item.templateQ[0] || '',
      })
      messages.push({
        role: 'system',
        content: item.answer,
      })
    }
  })
  return {
    uuid: uuid(),
    break: 0,
    genType: 'multiModelQa',
    subType: chatData.typeName,
    recall_datasets: fullTextArr,
    messages: messages,
    buildPrompt: isPrompt.includes(type) ? 1 : 0,
    model: aiAskStore.aiTemplateType,
    removeThinking: 0,
  }
}
// 提问
const handleQuestions = (q: string, templateQ?: string[]) => {
  state.question = q
  if (!q.trim()) {
    gMessageWarning({
      content: '请输入您的问题！',
    })
    return
  }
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
    think: '',
    isThinkFinished: false,
    isExpand: false,
    type: curHelper.value,
    typeName: curHelperData.value?.question || '',
    templateQ: curHelper.value ? templateQ || [] : [],
    likeType: 0,
    likeDetails: '',
  })
  nextTick(() => {
    scrollToBottom()
    handleSendData(curHelper.value)
  })
}
// 发送数据
const handleSendData = async (type: string, isReAnswer?: boolean) => {
  commonStore.stopAi = false

  if (hideReferences.includes(type)) {
    // 不显示参考文献
    isOpenRight.value = false
    referencesList.value = []
  } else {
    if (!isReAnswer || (isReAnswer && !referencesList.value.length)) {
      await getPaperRecall()
    }
  }
  fetchEventGpt({
    data: handleDealData(type),
    callData: (res: any) => {
      state.chatStatus = 'begin'
      handleReceivedData(res)
    },
  })

  exitHelper()
}
// 接收数据
const handleReceivedData = async (message: any) => {
  try {
    const { finish, code, ans, healthy, msg, ans_type } = message || {}

    if (commonStore.stopAi) {
      state.chatStatus = 'finish'
    }

    if (code * 1 == 201) {
      gMessageWarning({
        content: msg ?? '服务器错误!',
      })
      state.chatStatus = 'finish'
    }

    if (finish) {
      // 数据返回完成
      state.chatStatus = 'finish'
      if (healthy * 1 === 1) {
        handleMoreQuestion(state.question)
        if (referencesList.value.length) {
          // 有参考文献时 打标
          dataTracing()
        } else {
          saveHistoryRecode()
        }
      }
    }

    if (code * 1 == 200 && state.chatStatus !== 'finish') {
      const realAns = ans.replace("['", '').replace("']", '')
      state.answer += realAns
      if (aiAskStore.aiTemplateType.toLowerCase().includes('deepseek')) {
        if (ans_type === 'thinking') {
          state.qList[state.qList.length - 1].think += realAns
        } else {
          state.qList[state.qList.length - 1].answer += realAns
          // think有值，且开始正式问答，将isThinkFinished置为true
          state.qList[state.qList.length - 1].think &&
            (state.qList[state.qList.length - 1].isThinkFinished = true)
        }
      } else {
        state.qList[state.qList.length - 1].answer += realAns
      }
    }

    nextTick(() => {
      scrollToBottom()
    })
  } catch (error) {
    console.log(error)
    state.chatStatus = 'finish'
  }
}
// 去除对象中值为null、undefined 属性
const dealParamsDelNullUndefined = (obj: any) => {
  const params = omitBy(obj, (item: any) => {
    return !item
  })

  return params as any
}
// 保存历史信息
const saveHistoryRecode = async (val: any = null) => {
  // API 保存历史问题
  const chatData = state.qList.length > 0 ? state.qList[state.qList.length - 1] : ({} as any)
  const data = {
    category: '全库',
    question: chatData.question,
    sessionId: curSessionId.value[qAType.value],
    answer: chatData.answer,
    searchQuesionsJson: JSON.stringify({
      type: chatData.type,
      typeName: chatData.typeName,
      templateQ: chatData.templateQ,
      historyData: val || [],
      referencesList: chatData.referencesList || [],
      think: chatData.think,
    }),
  }
  state.question = ''
  state.answer = ''
  const params = dealParamsDelNullUndefined(data)
  kcQaStore.saveHistoryRecode(params, '全库')
}
// 停止回答
const handleStopAnswer = async () => {
  commonStore.stopAi = true
  state.chatStatus = 'finish'
  saveHistoryRecode()
}
// 重新回答
const handleReAnswer = () => {
  state.chatStatus = 'loading'
  state.question = state.qList[state.qList.length - 1].question
  state.qList[state.qList.length - 1].answer = ''
  handleSendData(state.qList[state.qList.length - 1].type, true)
}
const refreshPage = () => {
  window.location.reload()
}
// 更新推荐问题
const updateQ = (q: string) => {
  exitHelper()
  handleQuestions(q)
}

// 退出助手
const exitHelper = () => {
  kcQaStore.updateHelper({})
}

const delItem = (index: number) => {
  referencesList.value.splice(index, 1)
  handleReAnswer()
}
// 点击答案，获取当前答案参考文献
const onAnswer = (e: any, item: any) => {
  if (item.referencesList && item.referencesList.length) {
    referencesList.value = item.referencesList
    isOpenRight.value = true
  }
  nextTick(() => {
    console.log(e)
    if (e.target.className === 'ai-sup-a') {
      curReferences.value = e.target.dataset.filename
      referencesScrollbar()
    }
  })
}
// 选中右侧参考文献并滚动到顶
const referencesScrollbarRef = ref()
const referencesScrollbar = () => {
  const curEl = document.querySelector(`.${curReferences.value}`) as HTMLElement
  referencesScrollbarRef.value?.scrollTo({ top: curEl?.offsetTop, behavior: 'smooth' })
}
// 获取更多问题
const moreQuestionList = ref<any[]>([])
const handleMoreQuestion = async (inputStr: string) => {
  moreQuestionList.value = []
  fetchEventGpt({
    url: import.meta.env.VITE_EVENT_SOURCE_URL,
    data: {
      break: 0,
      uuid: uuid(),
      token: 0,
      genType: 'getThreeQuestion',
      input: inputStr,
      model: aiAskStore.aiTemplateType,
    },
    callData: (res: any) => {
      try {
        const { code, ans, msg, finish, ans_type } = res ?? {}
        if (code * 1 === 200) {
          // 过滤掉类型为thinking的数据，只取最后一次的问答
          if (ans_type !== 'thinking' && finish) {
            const ansArray = eval(ans)
            ansArray.length > 0 &&
              ansArray.map((item: any) => {
                item.question !== '' && moreQuestionList.value.push({ title: item.question })
              })
            nextTick(() => {
              scrollToBottom()
            })
          }
        } else {
          gMessageWarning({
            content: msg ?? '服务器错误!',
          })
        }
      } catch (error) {
        console.log(error)
      }
    },
  })
}
const scrollToBottom = () => {
  const scrollbarDom = scrollbar.value?.scrollbarInstRef?.containerRef as any
  const scrollHeight = scrollbarDom?.scrollHeight + scrollbarDom?.offsetHeight
  state.scrollHeight = scrollHeight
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
      answer: item.answer,
    })
  })
}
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
onMounted(() => {
  if (props.searchKey) {
    // 处理搜索问题
    handleQuestions(props.searchKey)
  }
})
</script>

<style lang="less" scoped>
@import './styles/full-style.less';
:deep(.answer-scrollbar) {
  height: calc(100vh - 220px);
}
.top-left-btn {
  position: absolute;
  top: 26px;
  left: 20px;
  font-size: 26px;
  color: #333333;
  z-index: 10;
}
.a-item {
  .item-content .txt {
    cursor: pointer;
  }
}
.right-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  img {
    margin-right: 6px;
  }
}
.right-part {
  .title {
    padding: 20px 20px 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .text {
      display: flex;
      align-items: center;
      font-weight: bold;
      font-size: 16px;
      img {
        margin-right: 6px;
      }
    }
    .n-button {
      .icon {
        font-size: 22px;
      }
    }
  }
  .references {
    padding: 0 10px;
    ul {
      li {
        padding: 15px 10px;
        & + li {
          border-top: 1px solid #e1e5eb;
        }
        .tit {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .text {
            flex: 1;
            width: calc(100% - 100px);
            display: flex;
            align-items: center;
            .no {
              width: 24px;
            }
            .icon {
              color: #ffae3c;
              font-size: 16px;
              margin-right: 6px;
            }
            :deep(.n-ellipsis) {
              flex: 1;
              // max-width: calc(100% - 24px);
              max-width: 100%;
            }
            a:hover {
              color: #0052d9;
            }
          }
          .icon-btns {
            width: 120px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            .n-button {
              margin-left: 8px;
              .icon {
                font-size: 16px;
                color: #748095;
              }
              &:nth-of-type(1) {
                margin-left: 0;
              }
            }
          }
        }
        .attr {
          margin-top: 8px;
          padding-left: 24px;
          display: flex;
          align-items: center;
          .icon {
            color: #155bff;
            font-size: 16px;
            margin-right: 6px;
          }
          .hide {
            opacity: 0;
          }
          & > span {
            margin-right: 10px;
          }
          :deep(.author) {
            max-width: 120px;
            margin-right: 10px;
          }
        }
        .chapter {
          margin-top: 6px;
          padding-left: 24px;
          .icon {
            color: #155bff;
            font-size: 16px;
            margin-right: 6px;
          }
        }
        .abstract {
          margin-top: 6px;
          padding-left: 46px;
          position: relative;
          &::before {
            position: absolute;
            left: 30px;
            top: 8px;
            content: '';
            display: inline-block;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #0052d9;
            margin-right: 6px;
          }
        }
        &.active {
          background-color: #e9f1ff;
          border-radius: 4px;
        }
      }
    }
  }
}
:deep(.n-tabs-tab--active) {
  font-weight: bold !important;
  font-size: 15px !important;
  color: #0052d9 !important;
}
.selectClass {
  :deep(.n-base-selection-label) {
    height: 40px;
  }
}
.n-tabs {
  margin-top: 20px;
}
.chap1Select {
  margin-top: 20px;
}
.chap1Class {
  margin-top: 20px;
  width: 100%;
  display: flex;
  justify-content: center;
  .leftBtn {
    width: 84px;
    height: 34px;
    background: #0052d9;
    color: #fff;
    border-radius: 4px;
    margin-right: 14px;
  }
  .rightBtn {
    width: 174px;
    height: 34px;
    border-radius: 4px;
    border: 1px solid #0052d9;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #2d6cf3;
    line-height: 70px;
  }
}
.chap2Class {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  .closeBtn {
    width: 84px;
    color: #0052d9 !important;
    border-radius: 4px;
    border: 1px solid #0052d9;
    margin-right: 14px;
  }
  .sureBtn {
    background: #0052d9 !important;
    width: 84px;
    color: #fff !important;
    border-radius: 4px;
  }
}
:deep(.n-form-item) {
  .n-form-item-feedback-wrapper {
    min-height: 0;
  }
}
</style>
