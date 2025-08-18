<!--
 * @Description: 右侧边栏
 * @Author: Xie YiMing
 * @Date: 2025-04-01 19:10:12
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 14:20:12
-->
<template>
  <div class="right-side">
    <!-- 灵感探索 technologyData.length > 0 -->
    <div v-if="false" class="inspiration-box">
      <div class="title">
        灵感探索
        <IconArrowMore @click="foldHandle" :class="{ 'is-rotate': isFold }" />
      </div>
      <div v-show="!isFold" class="inspiration" :class="{ 'is-close': isFold }">
        <n-scrollbar style="max-height: 100%">
          <ul>
            <li v-for="(item, index) in technologyData" :key="index">
              <n-ellipsis style="max-width: calc(100% - 15px)">
                <a href="javascript:;" v-renderMarkdown="item" style="cursor: default"></a>
                <template #tooltip>
                  <div style="max-width: 380px" v-renderMarkdown="item"></div>
                </template>
              </n-ellipsis>
            </li>
          </ul>
        </n-scrollbar>
      </div>
    </div>
    <!-- 推理活动 -->
    <div
      v-if="reasoningData.length > 0"
      class="reasoning-outside"
      :class="[
        { 'reasoning-outside-hight': technologyData.length === 0 },
        { 'reasoning-fold-hight': isFold },
      ]"
    >
      <div class="reasoning-box">
        <div class="reasoning">
          <div class="title"><span text="推理活动">推理活动</span> <i></i></div>
          <n-scrollbar style="max-height: calc(100% - 10px)" ref="scrollbar">
            <ListShow :source-list="reasoningData" @scrollToBottom="scrollToBottom" />
          </n-scrollbar>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { NScrollbar } from 'naive-ui'
import ListShow from './components/ListShowNew.vue'
import { IconArrowMore } from '@/icons'

defineProps({
  reasoningData: {
    type: Array,
    default: () => [],
  },
  technologyData: {
    type: Array,
    default: () => [],
  },
})

const scrollbar = ref<InstanceType<typeof NScrollbar> | null>(null)

const state = reactive({
  scrollHeight: 0 as any, // GPT滚动条位置
})

/**
 * 滚动到页面底部
 *
 * 该函数用于将滚动条滚动到页面底部。
 *
 * @returns 无返回值
 */
const scrollToBottom = () => {
  const scrollbarDom = scrollbar.value?.scrollbarInstRef?.containerRef as any
  const scrollHeight = scrollbarDom?.scrollHeight + scrollbarDom?.offsetHeight
  state.scrollHeight = scrollHeight
}

// 折叠灵感探索
const isFold = ref(false)
const foldHandle = () => {
  isFold.value = !isFold.value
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
</script>

<style scoped lang="less">
.right-side {
  width: 377px;
  margin: 57px 3px 0 0;
  .inspiration-box {
    margin-bottom: 20px;
    background: #4760fe;
    border-radius: 10px;
    .title {
      color: #ffffff;
      height: 50px;
      line-height: 50px;
      font-weight: bold;
      font-size: 18px;
      padding-left: 20px;
      position: relative;
      .icon {
        position: absolute;
        right: 20px;
        top: 17px;
        cursor: pointer;
        &.is-rotate {
          transform: rotate(-90deg);
        }
      }
    }
    .inspiration {
      height: 200px;
      background: linear-gradient(180deg, #e3efff 0%, #ffffff 40%);
      border-radius: 6px;
      padding: 10px 20px;
      transition: height 0.3s;
      &.is-close {
        height: 0;
        transition: height 0.3s;
      }
      ul {
        li {
          font-size: 14px;
          color: #333333;
          line-height: 30px;
          &::before {
            content: '';
            display: inline-block;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #7684a8;
            margin-right: 8px;
          }
        }
        :deep(.markdown-content) ol {
          margin-left: 20px;
        }
      }
    }
  }
}
.reasoning-outside {
  width: 100%;
  height: calc(100vh - 360px);
  background: linear-gradient(180deg, #fff 0%, #c7d8ff 100%);
  border-radius: 10px;
  padding: 2px;
  transition: width 0.3s;
  &.reasoning-outside-hight {
    height: 90%;
  }
  &.reasoning-fold-hight {
    height: calc(100vh - 160px);
  }
  .reasoning-box {
    height: 100%;
    background: linear-gradient(180deg, #e2eeff 0%, #ffffff 100%);
    border-radius: 8px;
    .reasoning {
      padding: 20px;
      height: 100%;
      .title {
        font-weight: bold;
        font-size: 18px;
        span {
          position: relative;
          color: #7a38fc;
          &::before {
            content: attr(text);
            position: absolute;
            z-index: 10;
            color: #0953fd;
            -webkit-mask: linear-gradient(to right, #7a38fc, transparent);
          }
        }
        i {
          display: inline-block;
          width: 22px;
          height: 23px;
          background: url(@/assets/images/agent/right/star.png) no-repeat center bottom;
          vertical-align: top;
          background-size: 20px 21px;
          margin-left: 5px;
        }
      }
    }
  }
}
</style>
