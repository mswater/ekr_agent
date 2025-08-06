<!--
 * @Description: 底部输入模块
 * @Author: Wu Fengmin
 * @Date: 2024-11-26 16:27:52
 * @LastEditors: Xie YiMing
 * @LastEditTime: 2025-06-27 14:56:11
-->
<template>
  <div class="outer-box">
    <!-- 暂时隐藏 -->
    <!-- <div v-if="props.showTopBtn" class="btn-box">
      <n-button class="active"><IconAIRobot></IconAIRobot>科创问答</n-button>
      <n-button><IconAiSearch></IconAiSearch>智能检索</n-button>
      <n-button><IconSearchDot></IconSearchDot>简单检索</n-button>
    </div> -->
    <div class="bottom-input border-active">
      <div class="inner-box">
        <div class="input-box">
          <div class="input-detail">
            <n-scrollbar style="height: 100%">
              <div class="analog-input" id="inputBox">
                <n-popover
                  :show="showAtResource"
                  trigger="manual"
                  placement="top-start"
                  class="at-resource-box"
                  to=".input-box"
                  style="padding: 0"
                >
                  <template #trigger>
                    <n-input
                      ref="inputRef"
                      type="textarea"
                      placeholder="请输入您想了解的内容，或输入@调用智能体。"
                      v-model:value="defaultInputVal"
                      @blur="handleInputBlur"
                      @focus="activeInputBox = true"
                      @input="handleInput"
                      @keydown.enter.prevent="handleSend()"
                    ></n-input>
                  </template>
                  <AtSelect :atSelectData="agentStore.atSelectData" @handleAt="handleAt" />
                </n-popover>
              </div>
            </n-scrollbar>
          </div>
          <div class="tips-btn">
            <div class="left-btn">
              <!-- <n-button
                :class="{ active: deepActive }"
                :bordered="false"
                @click="deepActive = !deepActive"
              >
                <IconDeepThink></IconDeepThink>深度思考
              </n-button>
              <n-button
                :class="{ active: netActive }"
                :bordered="false"
                @click="netActive = !netActive"
                ><IconEarth></IconEarth>联网搜索</n-button
              >
              <n-button
                :class="{ active: academicActive }"
                :bordered="false"
                @click="academicActive = !academicActive"
                ><IconAcademicSearch></IconAcademicSearch>学术搜索</n-button
              > -->
            </div>
            <div class="right-btn">
              <span>选择模型：</span>
              <n-select
                class="select-source"
                v-model:value="activeAskSource"
                label-field="val"
                value-field="code"
                :options="askSourceOptions"
                :render-option="renderAskSourceOptions"
                @update:value="changeAskSource"
                :style="{ width: activeAskSource.length > 10 ? '130px' : '110px' }"
              ></n-select>
              <n-tooltip v-if="showStopBtn" trigger="hover" placement="top">
                <template #trigger>
                  <n-button class="stop" round :bordered="false" @click="handleStopAnswer"
                    ><IconAiStop></IconAiStop
                  ></n-button>
                </template>
                停止回答
              </n-tooltip>
              <n-tooltip v-else trigger="hover" placement="top">
                <template #trigger>
                  <n-button
                    class="send"
                    round
                    :bordered="false"
                    :disabled="btnDisabled || defaultInputVal.trim() === ''"
                    @click="handleSend()"
                    ><IconBtnSend></IconBtnSend
                  ></n-button>
                </template>
                发送
              </n-tooltip>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { IconBtnSend, IconAiStop } from '@/icons'
import { gMessageWarning } from '@/plugins/naiveMessage'
import { NTooltip, type SelectOption } from 'naive-ui'
import { useAiAskStore } from '@/stores/fusion-report/ai-ask-store'
import ReportApi from '@/api/report/ReportApi'
import AtSelect from './AtSelect.vue'
import { useAgentStore } from '@/stores/agent/index'

const agentStore = useAgentStore()
const aiAskStore = useAiAskStore()
const activeAskSource = ref('huazhi')
const emits = defineEmits([
  'handleSend',
  'handleStopAnswer',
  'clear-input',
  'handleReferenceOutlineClick',
])
const route = useRoute()
const path = route.path
const props = defineProps({
  askData: {
    type: String,
    default: '',
  },
  showTopBtn: {
    type: Boolean,
    default: true,
  },
  btnDisabled: {
    type: Boolean,
    default: false,
  },
  showStopBtn: {
    type: Boolean,
    default: false,
  },
  fromPage: {
    type: String,
    default: '',
  },
})
const showAtResource = ref(false)
const askSourceOptions = ref([])
const activeInputBox = ref(false)
const defaultInputVal = ref('')
const atCode = ref('')
const inputRef = ref()
const deepActive = ref(true)
const netActive = ref(true)
const academicActive = ref(true)
// netActive.value = path === '/agent/theoretical-panorama' ? true : false
const activeSelectComponent = ref('')
// 下拉框显示提示
const renderAskSourceOptions = computed(() => {
  return ({ node, option }: { node: VNode; option: SelectOption }) => {
    return h(NTooltip, null, {
      trigger: () => node,
      default: () => option.val,
    })
  }
})

const handleInputBlur = () => {
  activeInputBox.value = false
  showAtResource.value = false
}
// 默认输入框输入事件
const handleInput = () => {
  // 仅在index页面时，才会显示@操作
  if (props.fromPage === 'index') {
    if (defaultInputVal.value) {
      const lastAt = defaultInputVal.value.lastIndexOf('@')
      if (lastAt !== -1 && !atCode.value) {
        showAtResource.value = true
      }
      if (lastAt === -1) {
        showAtResource.value = false
        atCode.value = ''
        activeSelectComponent.value = ''
      }
    } else {
      showAtResource.value = false
      atCode.value = ''
      activeSelectComponent.value = ''
    }
  }
}
const handleAt = (options: any) => {
  showAtResource.value = false
  defaultInputVal.value = defaultInputVal.value + options.val + ' '
  atCode.value = '@' + options.val + ' '
  activeSelectComponent.value = options.code
  inputRef.value.focus()
}
// 清空输入框  flag为true时，清空store中的数据；为false时，不清空
const clearInput = () => {
  defaultInputVal.value = ''
  emits('clear-input')
}

// 发送问题
const handleSend = () => {
  if (showAtResource.value) return
  const input = defaultInputVal.value.replace(atCode.value, '')
  if (input.trim() === '') {
    gMessageWarning({ content: '请输入内容' })
    return
  } else if (input.trim().length > 2000) {
    gMessageWarning({ content: '输入内容不能超过2000字' })
    return
  }
  if (props.fromPage === 'index') {
    emits('handleSend', input, activeSelectComponent.value)
  } else {
    emits('handleSend', input)
  }

  clearInput()
}

// 获取大数据引擎模版类型
const getAskSourceOptions = async () => {
  const [error, res] = await ReportApi.getGptModelList()
  if (error) return
  if (res.code === 200) {
    askSourceOptions.value = res.data
    aiAskStore.aiTemplateType = 'huazhi'
  }
}
// 切换大数据引擎模版
const changeAskSource = (val: string) => {
  aiAskStore.aiTemplateType = val
}
// 停止回答
const handleStopAnswer = () => {
  emits('handleStopAnswer')
}

const changeInputVal = (val: string) => {
  defaultInputVal.value = val.replace(/<br\s*\/?>/gi, '\n')
}

onMounted(() => {
  getAskSourceOptions()
})

defineExpose({
  changeInputVal,
})
</script>
<style lang="less" scoped>
.outer-box {
  position: relative;
  padding: 45px 0 30px;
  text-align: left;
  .bottom-input {
    position: relative;
    border-radius: 10px;
    border: solid 2px transparent;
    &.border-active {
      background-image: linear-gradient(-90deg, #7a38fc, #0d91fd);
      background-clip: border-box;
      box-shadow: 0px 5px 15px 0px rgba(51, 51, 255, 0.2);
    }
    h3 {
      font-size: 14px;
      line-height: 42px;
      padding: 0 12px 0 0;
      color: #495973;
      border-bottom: solid 1px #ebebf0;
    }
  }
  .title {
    display: flex;
    justify-content: space-between;
    height: 42px;
    line-height: 42px;
    padding: 0 12px;
    color: #222222;
    h3 {
      font-size: 14px;
      .icon {
        margin-right: 3px;
        vertical-align: -5px;
      }
    }
    .icon {
      font-size: 18px;
      color: #495973;
    }
  }

  .inner-box {
    border-radius: 10px;
    background: #ffffff;
  }
  .btn-box {
    display: flex;
    justify-content: flex-start;
    height: 56px;
    padding: 5px 2px 20px;
    :deep(.n-button) {
      --n-border: 1px solid transparent !important;
      --n-border-hover: 1px solid #4344e7 !important;
      --n-border-pressed: 1px solid transparent !important;
      height: 34px;
      color: #222222;
      font-size: 16px;
      background: #ffffff;
      border-radius: 8px;
      .icon {
        margin-right: 3px;
        font-size: 20px;
      }
      & + .n-button {
        margin-left: 10px;
      }
      &:hover {
        color: #4344e7;
      }
      &.active {
        --n-border: 1px solid #4344e7 !important;
        color: #4344e7;
      }
    }
  }

  .input-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 150px;
    padding: 10px;
    background: #ffffff;
    box-shadow: 0px 5px 15px 0px rgba(92, 92, 92, 0.05);
    border-radius: 10px;
    .input-detail {
      max-height: 120px;
      min-height: 60px;
      line-height: 30px;
      .analog-input {
        min-height: 60px;
        :deep(.n-select).select-source {
          width: auto;
          .n-base-selection {
            --n-height: 20px !important;
            --n-border: none !important;
            background: none;
          }
        }
        :deep(.n-input) {
          --n-border: none !important;
          --n-border-hover: none !important;
          --n-border-focus: none !important;
          --n-box-shadow-focus: none !important;
          font-size: 16px;
          .n-input-wrapper {
            padding: 0;
          }
          .n-input__textarea-el {
            height: 90px;
          }
        }
      }
      .grey {
        color: #aaaaaa;
      }
      .edit-input {
        display: inline-block;
        line-height: 24px;
        padding: 0 8px;
        margin: 0 5px;
        word-wrap: break-word;
        word-break: break-all;
        cursor: pointer;
        background: #e3e6ed;
      }
      :deep(.n-select) {
        width: auto;
        display: inline-block;
        margin: 0 5px;
      }
      :deep(.n-base-selection) {
        --n-height: 24px !important;
        --n-color: #edf3fd !important;
        --n-border: 1px solid #78abff !important;
        --n-text-color: #0052d9 !important;
        --n-arrow-color: #0052d9 !important;
        display: block;
      }
    }
    .tips-btn {
      display: flex;
      justify-content: space-between;
      height: 26px;
      .left-btn {
        display: flex;
        .n-button {
          height: 28px;
          margin-right: 15px;
          color: #4a5d7f;
          background: rgba(238, 245, 255, 0.6);
          border-radius: 8px;
          &.active {
            color: #4344e7;
            background: rgba(238, 245, 255, 1);
          }
          &:hover {
            color: #4344e7;
          }
          .icon {
            font-size: 20px;
            margin-right: 3px;
          }
        }
      }

      .right-btn {
        display: flex;
        line-height: 26px;
        font-size: 13px;
        color: #666666;
        .n-button {
          margin-left: 10px;
          .icon {
            font-size: 22px;
          }
        }
      }
      :deep(.n-select).select-source {
        .n-base-selection {
          --n-height: 26px !important;
          font-size: 13px;
        }
      }
    }

    :deep(.n-button).send {
      height: 26px;
      padding: 0 10px;
      color: #ffffff;
      background: linear-gradient(-90deg, #7a38fc, #0d91fd);
      .icon {
        font-size: 22px;
      }
    }
    :deep(.n-button).stop {
      height: 26px;
      padding: 0 8px;
      color: #ffffff;
      background: linear-gradient(-90deg, #7a38fc, #0d91fd);
      .icon {
        font-size: 22px;
      }
    }
  }
}
</style>
