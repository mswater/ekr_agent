<!--
 * @Description: Footer
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 14:17:06
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-07-30 19:56:54
-->
<template>
  <div class="footer">
    <div class="footer-top main-content">
      <div class="logo">
        <a href="https://kjqytest.cnki.net/new" target="_blank">
          <img
            src="@/assets/images/home/logo-white.png"
            width="183"
            height="31"
            alt="专利检索分析系统"
          />
        </a>
        <p>©&nbsp;1998--{{ year }}&nbsp;中国知网（CNKI）</p>
      </div>
      <div class="top-r-info">
        <ul class="about">
          <li><a target="_blank" href="http://cnki.net/gycnki/gycnki.htm">关于我们</a></li>
          <li>
            <a target="_blank" href="http://www.cnki.net/other/gonggao/gongsirongyu.html">
              CNKI荣誉
            </a>
          </li>
          <!-- <li>
            <a target="_blank" href="">版权公告</a>
          </li> -->
          <li>
            <a target="_blank" href="http://service.cnki.net/">客服中心</a>
          </li>
          <li><a target="_blank" href="https://service.cnki.net/">在线咨询</a></li>
          <li><a target="_blank" href="https://service.cnki.net/home?flag=1">用户建议</a></li>
          <li>
            <a target="_blank" href="https://piccache.cnki.net/index/cnkirecruit/index.html"
              >知网招聘</a
            >
          </li>
        </ul>
        <ul class="contact">
          <li>
            <p>服务热线：</p>
            <p class="num">400-810-9888</p>
          </li>
          <li>
            <p>在线咨询：</p>
            <p class="num">service.cnki.net</p>
          </li>
          <li>
            <p>邮件咨询：</p>
            <p class="num">help@cnki.net</p>
          </li>
        </ul>
      </div>
    </div>
    <n-divider class="footer-divider" title-placement="center"></n-divider>
    <div class="bottom-info">
      <div>
        <p class="consult">
          <span>同方知网数字出版技术股份有限公司</span>
          <span> 京ICP证040431号&nbsp;&nbsp; </span>
          <a href="https://piccache.cnki.net/index/images/gb/416.jpg" target="_blank"
            >网络出版服务许可证网出证(京)字第416号</a
          >
          <span><img src="@/assets/images/home/ba_logo.png" />京公网安备 11010802020460 号</span>
        </p>
        <p class="consult">
          <span>互联网宗教信息服务许可证：京（2022）0000115</span>
          <span>
            《中国学术期刊（光盘版）》电子杂志社有限公司 KDN 平台基础技术由 KBASE 11.0 提供.
          </span>
        </p>
      </div>
      <div>
        <img src="@/assets/images/home/kx_logo.png" />
      </div>
    </div>
  </div>
  <!-- <n-back-top :right="100" /> -->
</template>

<script lang="ts" setup>
// import { websiteConfig } from '@/config/'
import { onMounted } from 'vue'
// const router = useRouter()

onMounted(() => {})

// const config = websiteConfig

const year = ref(new Date().getFullYear())

// function linkToCNKI() {
//   router.push({ path: '/home' })
// }
</script>

<style scoped lang="less">
.footer {
  position: relative;
  height: @footer-height;
  background: #25282a url('@/assets/images/home/footer-rbj.png') right bottom no-repeat;
  background-size: auto;
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    background: url('@/assets/images/home/footer-lbj.png') left top no-repeat;
    background-size: auto;
  }
  .footer-top {
    position: relative;
    max-width: 1400px;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 75px 0 50px;
    z-index: 5;
    .logo {
      width: 356px;
      p {
        line-height: 40px;
        font-size: 14px;
        color: #adb0be;
      }
    }
    .about {
      li {
        display: inline-block;
        line-height: 48px;
        margin-right: 100px;

        &:last-child {
          margin-right: 0;
        }
        a {
          color: #dbdde5;
          font-size: 16px;
          &:hover {
            color: #ffffff;
          }
        }
      }
    }
    .contact {
      display: flex;
      margin-top: 30px;
      li {
        width: 300px;
      }
      p {
        line-height: 24px;
        font-size: 16px;
        color: #f9faff;
        &.num {
          line-height: 40px;
          font-size: 20px;
        }
      }
    }
  }
  .consult {
    color: #adb0be;
    font-size: 14px;
    line-height: 30px;
    span {
      padding: 0 15px;
      &:first-child {
        padding-left: 0;
      }
      img {
        margin-right: 8px;
        vertical-align: text-bottom;
      }
    }
    a {
      cursor: pointer;
      &:hover {
        color: @primary-color;
      }
    }
  }
  .bottom-info {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 55px auto 0;
    width: 1400px;
    z-index: 4;
    .n-divider.n-divider--vertical {
      width: 0.5px;
      background-color: rgba(204, 204, 204, 0.5);
    }
  }
  :deep(.n-divider.footer-divider:not(.n-divider--dashed)) {
    width: 100%;
    margin: 0 auto;
    height: 0.5px;
    .n-divider__line {
      background-color: #424248;
    }
  }
}
</style>
<style lang="less">
.n-back-top {
  z-index: 9999;
}
</style>
