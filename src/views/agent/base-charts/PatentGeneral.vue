<!--
 * @Description:
 * @Author: Ma MengRu
 * @Date: 2024-04-09 10:44:30
 * @LastEditors: liqingying
 * @LastEditTime: 2025-07-09 15:37:49
-->
<template>
  <div class="patent-general">
    <ul class="data-list">
      <li>
        <p class="label">总申请量</p>
        <p class="count">{{ data.patentNumber || 0 }}</p>
      </li>
      <li>
        <p class="label">多边申请(按简单同族去重)</p>
        <p class="count">{{ data.multiPatentNumber || 0 }}</p>
      </li>
      <li>
        <p class="label">PCT申请</p>
        <p class="count">{{ data.pctPatentNumber || 0 }}</p>
      </li>
      <li>
        <p class="label">有效专利</p>
        <p class="count">{{ data.validPatentNumber || 0 }}</p>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  data: {
    required: true,
    type: Object,
    default: () => ({}),
  },
})

onMounted(() => {})
</script>

<style scoped lang="less">
.data-list {
  display: flex;
  min-height: 86px;
  border: 1px solid #d0d4dc;
  padding: 20px;
  box-sizing: border-box;
  margin-top: 20px;
  justify-content: space-between;
  li {
    padding: 0 15px;
    position: relative;
    &:last-child {
      padding: 0 0 0 20px;
    }
    & + li {
      &::before {
        content: '';
        display: block;
        width: 1px;
        height: 72px;
        background: #e9edf3;
        position: absolute;
        left: 0;
      }
    }
    .label {
      font-size: 14px;
      color: #666;
    }
    .count {
      font-weight: bold;
      font-size: 18px;
      color: #000000;
      margin-top: 30px;
    }
  }
}
</style>
