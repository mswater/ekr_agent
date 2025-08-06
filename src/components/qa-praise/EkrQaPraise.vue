<!--
 * @Author: zxin
 * @Date: 2024-12-05 10:13:27
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-05-19 14:45:33
 * @Description: 问答点赞/不喜欢
-->
<template>
  <span>
    <n-tooltip placement="top" trigger="hover">
      <template #trigger>
        <IconSystemRecommend
          class="praise"
          :class="{ active: isPraise === 1 }"
          @click="handlePraise"
        ></IconSystemRecommend>
      </template>
      <span>点赞</span>
    </n-tooltip>
    <n-popover
      :show="showPopover"
      ref="dislikeRef"
      trigger="manual"
      style="--n-padding: 0 !important; border-radius: 5px"
    >
      <template #trigger>
        <n-tooltip placement="top" trigger="hover">
          <template #trigger>
            <IconSystemRecommend
              :class="{ active: isPraise === 2 }"
              class="dislike"
              @click="handlePopover"
            ></IconSystemRecommend>
          </template>
          <span>不喜欢</span>
        </n-tooltip>
      </template>
      <div class="dislike-box">
        <h3 class="dislike-title">您的反馈将帮助我们进一步优化</h3>
        <ul class="dislike-choose">
          <li
            v-for="(item, index) in QuestionList"
            :class="{ dislikeActive: model.opinion.includes(item.question) }"
            :key="index"
            @click="handleOpinion(item.question)"
          >
            {{ item.question }}
          </li>
        </ul>
        <div class="dislike-input">
          <n-input
            v-model:value="model.feedback"
            type="textarea"
            :rows="5"
            maxlength="300"
            show-count
            placeholder="请描述您的具体问题"
          />
        </div>
        <div class="bottom-btn">
          <n-button class="cancel" @click="cancel">取消</n-button>
          <n-button
            class="confim"
            @click="confirm"
            :disabled="model.feedback.trim() === '' && model.opinion.length === 0"
            >确认</n-button
          >
        </div>
      </div>
    </n-popover>
  </span>
</template>

<script lang="ts">
import { IconSystemRecommend } from '@/icons'
import KcQaApi from '@/api/kc-qa/KcQaApi'
import { gMessageError, gMessageSuccess } from '@/plugins/naiveMessage'
import { cloneDeep } from 'lodash-es'

export default defineComponent({
  name: 'EkrQaPraise',
  props: {
    title: {
      type: String,
      default: '',
    },
    data: {
      type: Object,
      default: () => ({
        sessionId: '',
        likeType: '',
        likeDetails: '',
      }),
    },
    curSessionId: {
      type: String,
      default: '',
    },
  },
  components: {
    IconSystemRecommend,
  },
  setup(props, { emit }) {
    let cloneLikeData = cloneDeep(props.data.likeType)
    const showPopover = ref(false) // 是否显示不喜欢弹窗
    const isPraise = ref(0) // 0: 未点赞 1: 已点赞 2: 不喜欢
    const model = ref({
      opinion: [] as string[],
      feedback: '',
    }) // 不喜欢弹窗数据
    const dislikeRef = ref()
    const QuestionList = ref([] as any) // 不喜欢问题列表
    const praiseData = ref({ sessionId: '', likeType: 0, likeDetails: '' }) // 点赞数据

    // 选择不喜欢问题
    const handleOpinion = (item: string) => {
      if (model.value.opinion.includes(item)) {
        model.value.opinion = model.value.opinion.filter(i => i !== item)
      } else {
        model.value.opinion.push(item)
      }
    }

    // 取消
    const cancel = () => {
      showPopover.value = false
      model.value = {
        opinion: [],
        feedback: '',
      }
    }

    // 提交不喜欢
    const confirm = () => {
      let details = JSON.stringify(model.value)
      let params = {
        sessionId: props.curSessionId,
        likeType: 2,
        likeDetails: details,
      }
      updateQuestion(params)
    }

    // 是否已经选择不喜欢
    const handlePopover = () => {
      if (cloneLikeData === 2) {
        showPopover.value = false
        let params = {
          sessionId: props.curSessionId,
          likeType: 0,
          likeDetails: '',
        }
        updateQuestion(params)
      } else {
        showPopover.value = true
      }
    }

    // 获取不喜欢问题列表
    const getPresetQuestionList = async (type: string) => {
      const [error, res] = await KcQaApi.getPresetQuestionList({
        typeList: type,
      })
      if (error) return
      if (res.code === 200) {
        QuestionList.value = res.data[type] || []
      }
    }

    // 点赞
    const handlePraise = async () => {
      const params = {
        sessionId: props.curSessionId,
        likeType: 0,
        likeDetails: '',
      }
      if (cloneLikeData === 1) {
        params.likeType = 0
        cloneLikeData = 0
      } else {
        params.likeType = 1
        cloneLikeData = 1
      }

      updateQuestion(params)
    }

    // 更新点赞数据
    const updateQuestion = async (params: any) => {
      const [error, res] = await KcQaApi.updateQuestion(params)
      if (error) return
      if (res.code === 200) {
        praiseData.value = params
        isPraise.value = params.likeType
        showPopover.value = false
        model.value = {
          opinion: [],
          feedback: '',
        }
        gMessageSuccess({
          content: params.likeType === 1 ? '感谢您的支持' : '反馈成功',
        })
      }
    }

    onMounted(() => {
      getPresetQuestionList('点赞')
    })

    watchEffect(() => {
      // isPraise.value = props.data?.likeType ?? 0
      const details = JSON.parse(props.data.likeDetails || '{"opinion":[],"feedback":""}')
      model.value.opinion = details.opinion
      model.value.feedback = details.feedback || ''
      praiseData.value = {
        sessionId: props.data.sessionId,
        likeType: props.data.likeType,
        likeDetails: details,
      }
    })

    return {
      model,
      cancel,
      confirm,
      dislikeRef,
      handleOpinion,
      getPresetQuestionList,
      QuestionList,
      isPraise,
      showPopover,
      handlePopover,
      handlePraise,
      updateQuestion,
    }
  },
})
</script>

<style lang="less" scoped>
.dislike {
  transform: rotate(180deg);
  margin-left: 10px;
}
.dislike-box {
  width: 460px;
  .dislike-title {
    background: linear-gradient(-90deg, #f5f7fb 0%, #d1e2ff 100%);
    border-radius: 8px;
    padding: 10px 18px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #748095;
    margin-bottom: 10px;
  }
  .dislike-choose {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 18px 20px;
    li {
      margin-top: 10px;
      background: #edf3fd;
      border-radius: 4px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      border: 1px solid transparent;
      padding: 5px 13px;
      cursor: pointer;
    }
    .dislikeActive {
      background: #edf3fd;
      border-radius: 4px;
      border: 1px solid #0052d9;
      color: #0052d9;
    }
  }
  .dislike-input {
    padding: 0 18px;
    :deep(.n-input) {
      .n-input-word-count {
        width: 100%;
        height: 26px;
        padding: 0 16px;
        background: #f8f8f8;
        font-family: Microsoft YaHei;
        font-weight: 400;
        font-size: 12px;
        color: #999999;
        bottom: 0;
        right: 0;
        text-align: right;
        line-height: 26px;
      }
    }
  }
  .bottom-btn {
    padding: 19px 20px 17px;
    display: flex;
    justify-content: center;
    .n-button {
      width: 84px;
      height: 34px;
      margin-right: 10px;
      border-radius: 5px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
    }
    .confim {
      background: #0052d9;
      color: #fff;
      color: #ffffff;
    }
    .cancel {
      background: #fff;
      border: 1px solid #0052d9;
      color: #2d6cf3;
    }
  }
}
.active {
  fill: #0052d9 !important;
}
</style>
