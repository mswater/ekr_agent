<!--
 * @Description: 会话记录
 * @Author: Xie YiMing
 * @Date: 2025-04-30 09:30:07
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-31 14:08:35
-->
<template>
  <div :class="['left-row']">
    <n-space class="expand-icon mt7" vertical :align="'center'" :size="[0, 24]">
      <n-tooltip trigger="hover" placement="right">
        <template #trigger>
          <IconChat
            class="tint-color"
            style="font-size: 36px; transform: rotateY(180deg)"
            @click="goAgentIndex"
          />
        </template>
        <span>返回智能体首页</span>
      </n-tooltip>

      <!-- <n-tooltip placement="bottom" trigger="hover">
        <template #trigger>
          <IconBackLeft class="tint-color size-24" @click="isExpand = true" />
        </template>
        <span>展开</span>
      </n-tooltip> -->
      <n-tooltip placement="right" trigger="hover">
        <template #trigger>
          <IconChatHistoryLine
            @click="onTab('conversation')"
            class="mt15"
            style="font-size: 20px"
          />
        </template>
        <span>会话记录</span>
      </n-tooltip>
      <n-tooltip placement="right" trigger="hover">
        <template #trigger>
          <IconReportRound @click="onTab('report')" class="size-26" />
        </template>
        <span>报告</span>
      </n-tooltip>
    </n-space>
    <div class="expand-content" v-if="isExpand">
      <n-space :align="'center'" :size="[7, 0]">
        <div
          class="btn"
          :class="{ 'active-color': currentTab === 'conversation' }"
          @click="onTab('conversation')"
        >
          <IconChatHistoryLine />会话记录
        </div>
        <div
          class="btn"
          :class="{ 'active-color': currentTab === 'report' }"
          @click="onTab('report')"
        >
          <IconReportRound class="size-18" />报告
        </div>
        <n-tooltip placement="bottom" trigger="hover">
          <template #trigger>
            <IconBackLeft class="fold-icon tint-color size-18" @click="isExpand = false" />
          </template>
          <span>收起</span>
        </n-tooltip>
      </n-space>
      <!-- 会话记录 -->
      <div v-if="currentTab === 'conversation'">
        <List ref="listRef" />
      </div>
      <!-- 报告 -->
      <div v-else>
        <ReportList />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IconBackLeft, IconChat, IconChatHistoryLine, IconReportRound } from '@/icons'
import List from './components/List.vue'
import ReportList from './components/ReportList.vue'

const isExpand = ref(false)
const currentTab = ref('')
// tab切换
const onTab = (tab: string) => {
  isExpand.value = true
  currentTab.value = tab
}

// 会话历史列表
const listRef = ref()
const getConversationHistoryList = async () => {
  listRef.value?.getConversationList()
}
const route = useRoute()
const router = useRouter()
const goAgentIndex = () => {
  if (route.path === '/agent/qa') {
    window.location.reload()
  } else {
    router.push('/agent')
  }
}
defineExpose({ isExpand, getConversationHistoryList })
</script>
<style lang="less" scoped>
@size-18: 18px;
@size-24: 24px;
@size-26: 26px;
@mt15: 15px;
@active-color: rgba(255, 255, 255, 0.9);
@icon-color: #748095;
@mb15: 15px;
.size-24 {
  font-size: @size-24;
}
.size-26 {
  font-size: @size-26;
}
.left-row {
  width: 60px;
  height: calc(100vh - 10px);
  border-radius: 20px 0px 0px 20px;
  padding: 10px 15px 20px;
  position: relative;
  &.expand-left {
    width: 292px;
    min-width: 292px;
  }
  .size-18 {
    font-size: @size-18;
  }
  .mt15 {
    margin-top: @mt15;
  }
  .mb15 {
    margin-bottom: @mb15;
  }
  .mt7 {
    margin-top: 7px;
  }
  .dib {
    display: inline-block;
  }
  .expand-icon {
    .icon.tint-color {
      color: #fff;
      transform: rotate(180deg);
    }
    .icon {
      cursor: pointer;
      color: #fff;
      &:hover {
        color: @active-color;
      }
    }
  }
  .expand-content {
    background: #ffffff;
    position: absolute;
    left: 60px;
    top: 0;
    bottom: 0;
    z-index: 1000;
    width: 292px;
    padding: 20px;
    border-radius: 20px 0px 0px 20px;
    .n-space {
      position: relative;
      .btn {
        background: #ebeffa;
        border-radius: 6px;
        color: #748095;
        width: 90px;
        font-size: 14px;
        height: 34px;
        line-height: 34px;
        text-align: center;
        cursor: pointer;
        .icon {
          margin-right: 2px;
        }
        &.active-color {
          background: #5367ff;
          color: #fff;
        }
      }
      .tint-color {
        color: #b1c1dc;
        cursor: pointer;
      }
      .fold-icon {
        position: absolute;
        right: 0;
        top: 8px;
      }
    }
    .n-input {
      text-align: left;
      --n-border: 1px solid #bbb !important;
      border-radius: 6px;
      .icon {
        color: @icon-color;
        font-size: @size-18;
        cursor: pointer;
      }
    }
  }
  .list {
    .type-btn,
    .delete-check {
      cursor: pointer;
      &:hover {
        color: @active-color;
      }
      &.active-color {
        color: @active-color;
      }
    }
    .type-btn {
      margin-left: 5px;
    }
    .edit-icon {
      color: #999;
      margin-left: 10px;
      cursor: pointer;
      &:hover {
        color: @active-color;
      }
    }
    .list-item {
      display: flex;
      align-items: center;
      position: relative;
      height: 33px;
      line-height: 33px;
      padding: 0 5px;
      text-align: left;
      &:hover {
        background: #ebeffa;
        border-radius: 6px;
        .btn-group {
          display: block;
        }
      }
      .n-checkbox {
        margin-right: 5px;
      }
      .btn-group {
        display: none;
        position: absolute;
        right: 0;
        top: 0;
        z-index: 1;
        width: 80px;
        height: 33px;
        text-align: right;
        margin-right: 5px;
        background: linear-gradient(to right, rgba(235, 239, 250, 0.38), #ebeffa 25%);
        .n-button {
          --n-border: none !important;
          --n-border-hover: none !important;
          &:hover {
            background-color: #d1dfff;
            color: @active-color;
          }
        }
      }
    }
  }
}
</style>
