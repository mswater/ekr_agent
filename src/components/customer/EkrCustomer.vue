<!--
 * @Author: LYM
 * @Date: 2024-10-26 17:09:30
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-30 15:16:30
 * @Description: 客服
-->
<template>
  <div class="customer">
    <a
      class="customer-btn"
      :href="url"
      target="_blank"
      :style="{ transform: showComplete ? 'translateX(0)' : 'translateX(25px)' }"
      @mouseenter="showComplete = true"
      @mouseleave="showComplete = false"
    >
      <span><i></i><b>在线咨询</b></span>
    </a>
  </div>
</template>

<script lang="ts">
export default defineComponent({
  name: 'EkrCustomer',
  props: {
    url: {
      type: String,
      required: false,
      default: 'https://service.cnki.net/home',
    },
  },
  components: {},
  setup() {
    const showComplete = ref(false) // 显示完成

    return {
      showComplete,
    }
  },
})
</script>

<style lang="less" scoped>
.customer {
  .customer-btn {
    display: block;
    width: 45px;
    height: 45px;
    padding: 5px;
    border-radius: 8px;
    background-color: #2371ef;
    position: fixed;
    top: 80%;
    right: 0;
    z-index: 999;
    transform: translateX(0);
    transition: transform 0.3s ease-in-out;
    & > span {
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    i {
      display: block;
      height: 35px;
      margin-left: 1px;
      background: url(@/assets/images/icons.png) no-repeat;
      background-size: cover;
    }
    b {
      display: none;
      padding-top: 2px;
      font-size: 12px;
      text-align: center;
      color: #fff;
      line-height: 16px;
    }
    &:hover {
      cursor: pointer;
      i {
        display: none;
      }
      b {
        display: block;
      }
      .close-icon {
        display: block;
      }
    }
  }
  .close-icon {
    position: absolute;
    top: -10px;
    right: -10px;
    width: 20px;
    height: 20px;
    color: #2371ef;
    cursor: pointer;
    border-radius: 50%;
    border: 2px solid #2371ef;
    background-color: #fff;
    display: none;
    &:hover {
      transform: rotate(90deg);
      transition: all 0.3s ease-in-out;
    }
  }
}
</style>
