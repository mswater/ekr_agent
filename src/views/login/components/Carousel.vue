<!--
 * @Description: 
 * @Author: liqingying
 * @Date: 2024-07-24 13:59:37
 * @LastEditors: Ma MengRu
 * @LastEditTime: 2024-12-31 15:02:42
-->
<template>
  <n-carousel autoplay dot-type="line">
    <div class="carousel-img">
      <img src="@/assets/images/login/Tab1.png" />
      <div class="content">
        <h4>汇聚全球海量数据</h4>
        <p>中外专利数据、专利法律与事务信息数据、非专利学术文献数据</p>
      </div>
    </div>
    <div class="carousel-img">
      <img src="@/assets/images/login/Tab2.png" />
      <div class="content">
        <h4>多场景专利可视化分析</h4>
        <p>专利技术分析、聚类分析、竞争性分析、区域技术分析、专利运营分析</p>
      </div>
    </div>
    <div class="carousel-img">
      <img src="@/assets/images/login/Tab3.png" />
      <div class="content">
        <h4>专利申请前评估</h4>
        <p>专利内容新颖性分析、专利价值度预测、专利申请前景分析</p>
      </div>
    </div>
    <div class="carousel-img">
      <img src="@/assets/images/login/Tab4.png" />
      <div class="content">
        <h4>AI技术交底书编辑助手</h4>
        <p>技术交底书自动生成，AI智能助手协助编辑</p>
      </div>
    </div>
  </n-carousel>
</template>

<script lang="ts" setup>
onMounted(() => {})
</script>

<style scoped lang="less">
.carousel-img {
  img {
    width: 100%;
  }
  .content {
    text-align: center;
    padding-top: 20px;
    h4 {
      font-size: 24px;
      color: #2371ef;
    }
    p {
      font-size: 18px;
      color: #8592ab;
      margin-top: 10px;
    }
  }
}
.n-carousel.n-carousel--bottom {
  :deep(.n-carousel__dots) {
    bottom: 0 !important;
    .n-carousel__dot {
      background-color: #c4d7f8;
      &.n-carousel__dot--active {
        background-color: #2371ef;
      }
    }
  }
}
</style>
