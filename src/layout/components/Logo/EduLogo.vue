<!--
 * @Description: Logo
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 16:24:13
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-10 17:15:09
-->
<template>
  <div class="logo">
    <!-- <img @click="linkToCNPat" :src="isInBanner ? config.cnPatLogoDark : config.cnPatLogo" alt="" /> -->
    <!-- <img @click="linkToCNKI" :src="isInBanner ? config.darkLogo : config.logoMin" alt="" /> -->
    <!-- <n-divider v-if="isInBanner" vertical></n-divider>
    <h3 v-if="isInBanner" @click="linkToHome">
      {{ isExamineVersion ? config.examineVersionTitle : config.title }}
    </h3> -->
    <img
      class="patent-logo"
      @click="linkToHome"
      :src="isInBanner ? config.patentLogoDark : config.patentLogo"
      alt=""
    />
  </div>
</template>

<script lang="ts" setup>
import { websiteConfig } from '@/config/'

const config = websiteConfig
const router = useRouter()
const route = useRoute()

// 是否是审查版
// const isExamineVersion = computed(() => route.path.indexOf('/professional') !== -1)

const isInBanner = computed(() => {
  return route.meta.header === 'banner'
})

function linkToHome() {
  window.open('https://kjqytest.cnki.net/new/edu/', '_blank')
}

/* function linkToCNKI() {
  const win = window.open('https://www.cnki.net/', '_blank')
  if (win) win.opener = null
}

function linkToCNPat() {
  const win = window.open('https://www.cnpat.com.cn/', '_blank')
  if (win) win.opener = null
} */
</script>

<style scoped lang="less">
@text-color: #333;
.logo {
  height: @header-height;
  display: flex;
  align-items: center;
  img {
    height: 30px;
    cursor: pointer;
    margin-right: 15px;
    &:first-child {
      height: 30px;
    }
  }
  h3 {
    color: #000;
    cursor: pointer;
    font-size: 22px;
    font-weight: bold;
  }
}
</style>
