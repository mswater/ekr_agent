<!--
 * @Description: 登录页面
 * @Author: Chen Fengtao
 * @Date: 2023-03-23 13:41:25
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-02 17:53:05
-->
<template>
  <div class="login">
    <HeaderView></HeaderView>
    <div class="login-group">
      <div class="login-logo">
        <Carousel></Carousel>
      </div>
      <div class="login-box">
        <loginForm></loginForm>
      </div>
    </div>
    <div class="bottom-info main-content">
      <n-space justify="center">
        <span>京ICP证040431号</span>
        <a href="https://piccache.cnki.net/index/images/gb/416.jpg" target="_blank">
          网络出版服务许可证网出证(京)字第416号
        </a>
        <span>京公网安备 11010802020460 号</span>
        <span>互联网宗教信息服务许可证：京（2024）0000115</span>
      </n-space>
      <p>《中国学术期刊（光盘版）》电子杂志社有限公司 KDN 平台基础技术由 KBASE 11.0 提供.</p>
    </div>
  </div>
  <EkrCustomer />
</template>

<script setup lang="ts">
import { HeaderView } from '@/layout/index'
import Carousel from './components/Carousel.vue'
import loginForm from './components/LoginForm.vue'
</script>

<style lang="less" scoped>
.login {
  height: 100vh;
  width: 100%;
  position: relative;
  background: url('@/assets/images/login/bg.png') center center no-repeat;
  background-size: cover;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.login-group {
  display: flex;
  justify-content: center;
  .login-logo {
    width: 666px;
    height: 580px;
    margin-right: 216px;
  }
  .login-box {
    width: 402px;
    min-height: 545px;
    background: rgba(255, 255, 255, 0.26);
    border: 2px solid #ffffff;
    box-shadow: 0px 0px 15px 0px rgba(69, 69, 69, 0.1);
    border-radius: 8px;
  }
}
.bottom-info {
  text-align: center;
  font-size: 12px;
  color: #8592ab;
  line-height: 20px;
  padding-bottom: 30px;
  a:hover {
    color: @primary-color;
  }
}
// 适配移动端媒体查询
@media (max-width: 768px) {
  .login-group {
    flex-direction: column-reverse;
    align-items: center;
    .login-logo {
      margin-right: 0;
      margin-bottom: 20px;
      width: 100%;
    }
    .login-box {
      margin-top: 20px;
      margin-top: 20px;
      width: 90%;
      max-width: 400px;
    }
  }
  .bottom-info.main-content {
    width: 100% !important;
  }
  :deep(.header .header-left) {
    min-width: 100% !important;
  }
  .layout-container {
    width: 100% !important;
  }
}
</style>
