<!--
 * @Description: 小助手
 * @Author: liqingying
 * @Date: 2025-04-01 19:39:52
 * @LastEditors: liqingying
 * @LastEditTime: 2025-05-19 14:52:26
-->
<template>
  <div class="helper">
    <div class="top-content"><span>Hi!</span>{{ helperData?.content }}</div>
    <p v-html="helperData?.tip"></p>
    <div class="helper-tag">
      <div class="btn-group">
        <span class="tit" v-if="helperData?.tags_title">{{ helperData?.tags_title }}：</span>
        <span
          class="btn"
          v-for="(item, index) in helperData?.tags"
          :key="index"
          @click="handChoose(item)"
        >
          <n-tooltip trigger="hover" v-if="helperData.tagTips && helperData.tagTips[index]">
            <template #trigger>
              <span v-html="item"></span>
            </template>
            {{ helperData.tagTips[index] }}
          </n-tooltip>
          <span v-html="item" v-else></span>
        </span>
      </div>
      <div class="btn-group" v-if="helperData?.tags1">
        <span class="tit" v-if="helperData?.tags_title1">{{ helperData?.tags_title1 }}：</span>
        <span
          class="btn"
          v-for="(item, index) in helperData?.tags1"
          :key="index"
          @click="handChoose(item)"
        >
          <n-tooltip trigger="hover" v-if="helperData.tagTips1 && helperData.tagTips1[index]">
            <template #trigger>
              <span v-html="item"></span>
            </template>
            {{ helperData.tagTips1[index] }}
          </n-tooltip>
          <span v-html="item" v-else></span>
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  helperData: {
    type: Object,
    default: () => ({} as any),
  },
})

const emits = defineEmits(['update-helper'])

const handChoose = (item: any) => {
  emits('update-helper', item)
}
</script>

<style lang="less" scoped>
.helper {
  background: url('@/assets/images/agent/helper-bg.png') center center no-repeat;
  background-size: 100% 100%;
  max-width: 1010px;
  min-height: 138px;
  padding: 24px 34px;
  border-radius: 20px;
  .top-content {
    font-weight: bold;
    font-size: 18px;
    color: #ffffff;
    line-height: 30px;
    margin-bottom: 14px;
    span {
      font-size: 26px;
      margin-right: 10px;
    }
  }
  p {
    font-size: 16px;
    color: #ffffff;
    line-height: 26px;
    margin-bottom: 10px;
  }
  .helper-tag {
    .btn-group {
      display: flex;
      flex-wrap: wrap;
      .tit {
        line-height: 34px;
        margin-top: 5px;
        font-size: 16px;
        color: #ffffff;
      }
      & + .btn-group {
        margin-top: 20px;
      }
      .btn {
        // height: 34px;
        color: #333333;
        background: #ffffff;
        border: 1px solid #ffffff;
        border-radius: 17px;
        margin-right: 10px;
        margin-top: 5px;
        font-size: 14px;
        font-family: Microsoft YaHei;
        font-weight: 400;
        padding: 0 20px;
        line-height: 32px;
        cursor: pointer;
        &:hover {
          color: #5655fd;
        }
        &.active {
          color: #5655fd;
        }
      }
      &.small {
        .btn {
          height: 32px;
          line-height: 32px;
          border-radius: 4px;
          padding: 0 12px;
          &.active {
            color: #0052d9;
            border-color: #0052d9;
            background: #edf3fd;
          }
        }
      }
      &.is-disabled {
        .btn {
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>
