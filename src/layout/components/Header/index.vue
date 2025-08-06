<!--
 * @Description: 页面头部
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 14:08:24
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-06 09:22:54
-->
<template>
  <div>
    <div
      class="header-item"
      id="cnkiLogin"
      :class="{ 'is-hide': isInLoginPage }"
      ref="loginRef"
    ></div>

    <div
      id="header"
      class="header"
      :class="{
        'active-login': isLogin,
        'in-login-page': isInLoginPage,
        'banner-header': isInBanner,
      }"
    >
      <div class="header-left">
        <!-- <ReportLogo v-if="showReportLogo"></ReportLogo> -->
        <EduLogo v-if="isEdu"></EduLogo>
        <Logo v-else></Logo>
        <span v-if="!isInBanner && isEdu" class="logo-title">高校知识产权信息服务平台</span>
      </div>
      <div
        class="header-right"
        v-if="!isInLoginPage && !isInTryUsePage"
        :style="{ justifyContent: 'flex-end' }"
      >
        <!-- n-menu上的v-if条件:  v-if="isInBanner || showHeaderMenu" -->
        <n-menu
          v-if="false"
          class="header-menu"
          v-model:value="activeKey"
          mode="horizontal"
          :inverted="false"
          :options="menuOptions"
          :dropdown-props="{ inverted: false, showArrow: false }"
          @update:value="handleUpdateValue"
        />
        <!-- <EduHeader v-if="isEdu"></EduHeader> -->
        <div class="header-item login-wrap">
          <n-flex class="avatar-wrap">
            <n-button text style="font-size: 22px" v-if="false">
              <n-icon>
                <IconLineQuestion></IconLineQuestion>
              </n-icon>
            </n-button>
            <!-- 登录按钮 -->
            <n-button
              v-if="!isLogin"
              @click="handleRouteLogin"
              type="primary"
              ghost
              round
              class="header-login-btn"
              :class="{
                'not-in-banner': !isInBanner,
              }"
            >
              登录
            </n-button>

            <!-- 用户名下拉菜单 -->
            <!-- <n-flex :align="'center'" v-else :size="[0, 0]"> -->
            <n-popover
              trigger="click"
              width="320px"
              :show-arrow="false"
              content-class="login-popover"
              footer-class="login-popover-footer"
              :to="false"
              v-else
            >
              <template #trigger>
                <span class="login-avatar">
                  {{ loginStore.name?.slice(0, 1) }}
                </span>
                <!-- <span class="username">{{ loginStore.name }}</span>
                  <n-button text style="font-size: 18px; height: 30px">
                    <n-icon>
                      <IconMoreFill></IconMoreFill>
                    </n-icon>
                  </n-button> -->
              </template>
              <div class="popover-content">
                <div class="info-wrap">
                  <span class="login-avatar">
                    {{ loginStore.name?.slice(0, 1) }}
                  </span>
                  <div class="info">
                    <div class="info-item name">
                      <span>{{ loginStore.name }}</span>
                    </div>
                    <div class="info-item" v-if="loginStore.unitName">
                      <span>{{ loginStore.unitName }}</span>
                    </div>
                    <div class="info-item" v-else-if="userCode">
                      <span>{{ userCode }}</span>
                    </div>
                  </div>
                </div>
                <div class="rights-info">
                  <div class="right-info-item" v-for="item in rightNameList" :key="item">
                    {{ item }}
                  </div>
                </div>
              </div>
              <template #footer>
                <n-flex :justify="'space-between'" style="height: 100%">
                  <n-button text class="my-account" @click="handleGoMyAccount"> 我的账户 </n-button>
                  <n-button text class="logout-btn" @click="handleLogout">
                    <template #icon> <IconLogout></IconLogout> </template>退出登录
                  </n-button>
                </n-flex>
              </template>
            </n-popover>
            <!-- </n-flex> -->

            <div v-if="!isInTryUsePage && isInBanner && !isLogin && false" class="header-item">
              <n-button type="primary" ghost round class="header-login-btn">
                <router-link to="/try-use" target="_blank"> 试用账号申请 </router-link>
              </n-button>
            </div>
          </n-flex>
        </div>
      </div>
    </div>
    <EkrVerify
      mode="pop"
      :captchaType="captchaType"
      :imgSize="{ width: '400px', height: '200px' }"
      ref="verify"
      @success="handleCaptchaSuccess"
    />
  </div>
</template>

<script lang="ts" setup>
import { gMessageInfo } from '@/plugins/naiveMessage'
import { useLoginStore } from '@/stores/login'
import type { MenuOption } from 'naive-ui'
import { RouterLink } from 'vue-router'
// import ReportLogo from '../Logo/Report.vue'
import loginApi from '@/api/login'
import { loginStatusCookieKey } from '@/config'
import { useEdu } from '@/hooks/useEdu'
import { IconLineQuestion, IconLogout } from '@/icons'
import { getStorage } from '@/utils'
import Cookies from 'js-cookie'
import EduLogo from '../Logo/EduLogo.vue'
import Logo from '../Logo/index.vue'
// import EduHeader from './EduHeader.vue'

const route = useRoute()
const isInLoginPage = computed(() => route.path === '/login')
const isInTryUsePage = computed(() => route.path === '/try-use')
const { isEdu } = useEdu()

const loginStore = useLoginStore()
loginStore.updateLoginStatus()
const isLogin = computed(() => loginStore.isLogin)

const { isLockUser, rightNameList, userCode } = storeToRefs(loginStore)

// 判断如果没有登录。尝试IP自动登录
if (!isLogin.value) {
  loginStore.autoLogin()
}

// 如果没有登录，共享cookies时，自动登录
const loginInfo = JSON.parse(Cookies.get('Ecp_LoginStuts') || '{}')
if (isLogin.value && getStorage('USERCODE') !== loginInfo.UserName) {
  loginStore.loginCnki(Cookies.get(loginStatusCookieKey), () => {
    if (route.path === '/login') {
      router.push((route.query.redirect as string) || '/')
    }
  })
}

const patentDomain = import.meta.env.VITE_PATENT_DOMAIN

const isInBanner = computed(() => {
  return route.meta.header === 'banner'
})

const menuOptions: MenuOption[] = [
  {
    label: renderMenuRoute('', '专利检索'),
    key: '/patent-analysis',
    children: [
      {
        label: renderMenuRoute('/search', '快速检索', true, '_blank'),
        key: 'CompetitionAnalysis',
      },
      {
        label: renderMenuRoute('/search/advanced', '高级检索', true, '_blank'),
        key: '/search/advanced',
      },
      {
        label: renderMenuRoute('/search/expert', '专业检索', true, '_blank'),
        key: 'OperationAnalysis',
      },
      {
        label: renderMenuRoute('/search/batch', '批量检索', true, '_blank'),
        key: '/search/batch',
      },
      {
        label: renderMenuRoute('/search/semantic', '语义检索', true, '_blank'),
        key: '/search/semantic',
      },
    ],
  },
  {
    label: renderMenuRoute('/report/list', '分析报告', true, '_blank'),
    key: '/report/panorama/',
  },
  {
    label: renderMenuRoute('/search/legalAffairs', '法律与事务信息', true),
    key: '/search/legalAffairs',
  },
  {
    label: renderMenuRoute(
      patentDomain + '/PatentKnowledge/PatentKnowledgeIndex.aspx',
      '知识库',
      true
    ),
    key: '/TranSearch',
  },
  {
    label: renderMenuRoute('/workbench/patentProposal', '工作台', false),
    key: '/workbench/patentProposal',
  },
]

const currentPath = useRoute().path
let activeKey = ref(currentPath)

watch(
  () => route.path,
  nv => {
    const currentPath = nv
    const temp = menuOptions.find((item: MenuOption) => {
      return currentPath.includes(item?.key as string)
    })
    activeKey.value = temp ? (temp.key as string) : currentPath
  },
  {
    immediate: true,
  }
)

const router = useRouter()
const handleRouteLogin = () => {
  router.replace({
    path: '/login',
  })
}

function handleUpdateValue(key: string) {
  activeKey.value = key
}

const handleLogout = () => {
  loginStore.logout(() => {
    // 保存当前路由地址，以便重定向
    const redirect = router.currentRoute?.value.fullPath
    // 跳转到登录页
    router.replace({
      path: '/login',
      query: {
        redirect,
      },
    })
  })
}

function renderMenuRoute(
  path: string,
  label: string,
  external: boolean = false,
  target: string = '_self'
) {
  if (external) {
    return () =>
      h(
        'a',
        {
          href: path,
          target: target,
          onclick: function () {
            if (label === '情报分析系统') {
              gMessageInfo({
                content: '即将推出',
                duration: 1000,
              })
              return false
            }
          },
        },
        { default: () => label }
      )
  }
  return () =>
    h(
      RouterLink,
      {
        to: {
          path,
        },
      },
      { default: () => label }
    )
}

// 集成初始化cnki登录
// initHeaderLogin()

const loginRef = ref<HTMLDivElement | null>(null)
const loginWidth = ref(175)
let observer: ResizeObserver | null = null

onMounted(() => {
  observer = new ResizeObserver((entries: any) => {
    for (const entry of entries) {
      const { width } = entry.contentRect
      loginWidth.value = width || 175
    }
  })

  observer.observe(loginRef.value as Element)
})

onBeforeUnmount(() => {
  observer && observer.disconnect()
})

const verify = ref(null) as any
const captchaType = ref('blockPuzzle') as any

watch(
  () => isLockUser.value,
  newValue => {
    if (newValue) {
      nextTick(() => {
        const captchaTypeList = ['blockPuzzle'] // ['blockPuzzle', 'clickWord']
        captchaType.value = captchaTypeList[Math.floor(Math.random() * captchaTypeList.length)]
        verify.value.show()
      })
    }
  }
)

/**
 * 处理验证码成功
 *
 * @param data 验证码验证
 * @returns 返回错误信息或者undefined
 */
const handleCaptchaSuccess = async (data: any) => {
  const { captchaVerification } = data || {}
  // 发送请求检查验证码，并处理响应
  const [error, res] = await loginApi.verifyCaptcha({
    captchaVerification,
  })

  if (error) return error
  if (res.code === 200) {
    isLockUser.value = false
  }
}

/**
 * 跳转到我的账户页面
 *
 * 打开一个新的浏览器窗口，并导航到指定的账户页面URL。
 *
 * @returns {void} 无返回值
 */
const handleGoMyAccount = () => {
  window.open(`${import.meta.env.VITE_ACCOUNT_URL}`, '_blank')
}
</script>

<style scoped lang="less">
@text-color: #333;
@menu-hover-color: @primary-color;

.circle-avatar {
  width: 32px;
  height: 32px;
  background: linear-gradient(90deg, #3e7dff 0%, #5b92fd 100%);
  border-radius: 50%;
  line-height: 32px;
  text-align: center;
  font-weight: 600;
}

.header {
  width: 100%;
  height: @header-height;
  background: url(@/assets/images/layout/header-bg.webp) no-repeat top left / 100% 100%;
  padding: 0 0 0 24px;
  display: flex;
  justify-content: space-between;
  // box-shadow: 0px 2px 10px 0px rgb(0 0 0 / 10%);
  border-bottom: 1px solid #dbdcdd;
  position: relative;
  z-index: 1000; // cnki登录框层级问题
  :deep(.n-menu.n-menu--horizontal .n-menu-item) {
    --n-item-text-color-horizontal: rgba(255, 255, 255, 0.7);
    --n-item-text-color-hover-horizontal: @menu-hover-color;
    --n-item-text-color-active-horizontal: @menu-hover-color;
    --n-item-text-color-active-hover-horizontal: @menu-hover-color;
    --n-item-text-color-child-active-horizontal: rgba(255, 255, 255, 0.7);
    --n-item-text-color-child-hover-horizontal: @menu-hover-color;
    --n-item-text-color-child-active-hover-horizontal: @menu-hover-color;
    height: 64px;
    .n-menu-item-content {
      height: 100%;
      font-size: 16px;
      &.n-menu-item-content--selected {
        position: relative;
        a {
          font-weight: bold;
        }
        &::after {
          content: '';
          width: 30px;
          height: 3px;
          background: linear-gradient(90deg, #ffe6d5 0%, #deaf80 100%);
          position: absolute;
          bottom: 18px;
          left: calc(50% - 15px);
        }
      }
    }
  }

  .header-right {
    height: @header-height;
    display: flex;
    justify-content: center;
    width: 100%;
    padding-right: 24px;
    .header-item {
      line-height: @header-height;
      padding: 0 10px;
      display: flex;
      align-items: center;
      color: @text-color;
      font-size: 14px;
      &.login {
        background-color: @primary-color;
        color: #fff;
        width: 90px;
        text-align: center;
        span {
          cursor: pointer;
          user-select: none;
        }
        .split {
          padding: 0 4px;
        }
      }
      .item-link {
        cursor: pointer;
        &:hover {
          color: @menu-hover-color;
        }
      }
      &.login-wrap {
        margin: 0 0px 0 130px;
        height: @header-height;
        .header-login-btn {
          min-width: 90px;
          --n-font-size: 16px !important;
        }
        .login-avatar:extend(.circle-avatar) {
          font-weight: 600;
          margin-right: 8px;
          transition: all 0.3s;
          cursor: pointer;
        }
        .username {
          font-weight: 400;
          font-size: 14px;
          color: #333639;
          user-select: none;
          transform: scale(0);
          width: 0;
          margin-right: 8px;
        }
        :deep(.n-button) {
          .icon {
            font-size: 18px;
          }
        }
        &:hover {
          .username {
            transform: scale(1);
            width: unset;
            transition: all 0.3s;
          }
        }
      }
    }
    .header-menu {
      margin-right: 60px;
      height: @header-height;
    }
    :deep(.search-strategy) {
      flex: 1;
      width: unset;
    }
  }
  .header-left {
    height: @header-height;
    min-width: 550px;
    display: flex;
    align-items: center;
    .logo-title {
      font-weight: bold;
      font-size: 18px;
      color: #ffffff;
    }
  }
  .header-right-btns {
    float: right;
    padding-right: 38px;
    line-height: 85px;
    opacity: 0.8;
    .n-button {
      margin-left: 10px;
    }
  }
  :deep(.n-divider.n-divider--vertical.n-divider--no-title) {
    --n-color: #748095 !important;
    margin: 0 15px;
  }
  &.banner-header {
    height: 0;
    // position: absolute;
    background-color: rgba(255, 255, 255, 0.3);
    border-bottom: none;
    padding: 0;
    .header-right {
      padding-right: 24px;
      .header-menu {
        :deep(.n-menu-item) {
          .n-menu-item-content-header a {
            color: #000 !important;
          }
        }
      }
      .header-item {
        color: #ffffff;
        :deep(.search-setting),
        .item-link {
          &:hover {
            color: #ffffff;
          }
        }
        &.login-wrap {
          --n-font-size: 16px !important;
        }
        .login-avatar {
          background: linear-gradient(90deg, #3e7dff 0%, #5b92fd 100%) !important;
          color: #f2f6fe !important;
        }
        .username {
          color: #333639 !important;
        }
        :deep(.n-button) {
          .icon {
            color: #333639 !important;
          }
        }
      }
    }
    .header-left {
      padding-left: 30px;
    }
    .header-right,
    .header-left {
      background-color: rgba(239, 239, 247, 0.3);
    }
  }
  &.active-login {
    .header-right {
      .header-item.login-wrap {
        .login-avatar {
          background: #f2f6fe;
          border-radius: 50%;
          color: #2371ef;
        }
        .username {
          font-weight: 400;
          font-size: 14px;
          color: #f2f6fe;
        }
        :deep(.n-button) {
          .icon {
            color: #f2f6fe;
          }
        }
      }
    }
  }
  .not-in-banner.n-button {
    --n-text-color: #f2f6fe !important;
    --n-text-color-hover: #fff !important;
    --n-text-color-pressed: #fff !important;
    --n-text-color-focus: #fff !important;
    --n-text-color-disabled: #fff !important;
    --n-border: 1px solid #f2f6fe !important;
    --n-border-hover: 1px solid #fff !important;
    --n-border-pressed: 1px solid #fff !important;
    --n-border-focus: 1px solid #fff !important;
    --n-border-disabled: 1px solid #f2f2f2 !important;
  }
  // 用户信息弹框
  :deep(.n-popover) {
    --n-padding: 0 !important;
    .login-popover {
      background: linear-gradient(179.99deg, rgba(7, 101, 233, 0.2) 0%, rgba(255, 255, 255, 0) 65%);
      border-radius: 4px;
      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 100%;
        height: 100%;
        background-image: url('@/assets/images/login/login-popover-bg.webp');
        background-repeat: no-repeat;
        background-position: right top;
      }
      .popover-content {
        padding: 0 20px;
        display: flex;
        flex-direction: column;
        padding: 20px;
        .info-wrap {
          display: flex;
          justify-content: space-between;
          .login-avatar:extend(.circle-avatar) {
            width: 40px;
            height: 40px;
            line-height: 40px;
            background: linear-gradient(90deg, #3e7dff 0%, #5b92fd 100%) !important;
            color: #f2f6fe;
            font-size: 18px;
          }
          .info {
            width: calc(100% - 40px);
            padding-left: 10px;
            flex: 1;
            position: relative;
            z-index: 200;
            .info-item {
              font-weight: 400;
              font-size: 13px;
              color: #8993a4;
              height: 20px;
              line-height: 20px;
              display: flex;
              align-items: center;
              &.name {
                font-weight: bold;
                font-size: 14px;
                color: #333639;
              }
            }
          }
        }
        .rights-info {
          display: flex;
          flex-wrap: wrap;
          padding: 20px 0 0;
          .right-info-item {
            height: 24px;
            background: linear-gradient(90deg, #d6e9ff 20%, #d9d9ff 100%);
            border-radius: 4px;
            padding: 0 6px;
            line-height: 24px;
            margin-right: 6px;
            color: #495973;
            font-size: 12px;
            margin-bottom: 5px;
          }
        }
      }
    }
    .login-popover-footer {
      padding: 0 20px;
      height: 36px;
      .logout-btn {
        --n-text-color-hover: #2371ef !important;
        --n-text-color-pressed: #2371ef !important;
        --n-text-color-focus: #2371ef !important;
        --n-font-size: 12px !important;
        .icon {
          font-size: 16px !important;
          color: #333639 !important;
        }
        &:hover {
          .icon {
            color: #2371ef !important;
          }
        }
      }
      .logout-btn.n-button {
        --n-icon-margin: 0 !important;
      }
      .my-account {
        --n-text-color-hover: #2371ef !important;
        --n-text-color-pressed: #2371ef !important;
        --n-text-color-focus: #2371ef !important;
        --n-font-size: 12px !important;
      }
    }
  }
}
:deep(.n-card > .n-card-header .n-card-header__main) {
  font-weight: 600;
}
.is-hide {
  opacity: 0;
}
</style>

<style lang="less">
.active-login {
  #cnkiLogin {
    #Ecp_top_login_div2 {
      // padding-right: 15px !important;
      #Ecp_top_login {
        display: none;
      }
      #Ecp_top_logout {
        padding-right: 15px !important;
      }
    }
  }
}
#cnkiLogin {
  // min-width: 265px;
  justify-content: end;
  padding-right: 0;
  position: absolute;
  top: 0;
  right: 0;
  height: @header-height;
  z-index: 1999;
  .ecp_top-nav {
    padding: 0 0 0 15px;
    display: flex;
    justify-content: space-between;
    z-index: 1;
    box-sizing: border-box;
    height: calc(@header-height - 1px);
    border: none;
    background: transparent;
    // border: 1px solid #36477d;
    // background: linear-gradient(90deg, #0a163f 0%, rgba(22, 37, 87, 0) 100%);
    // border-radius: 0px 0px 0px 20px;
    // margin-top: -80px;
    .ecp_tn-nav {
      display: none;
    }
    .ecp_tn-header {
      width: 100%;
    }
    #Ecp_header_mycnki,
    #Ecp_header_ChargeCenter {
      display: none;
    }
    .tn-person-r {
      height: 64px;
      & > div {
        height: 100%;
        line-height: @header-height;
        padding: 0;
      }
      .ecp_tn-title-login {
        padding: 0 0 0 10px !important;
      }
      .ecp_tn-title {
        font-size: 14px;
        color: @sub-color;
        .tn-greeting {
          left: unset;
          top: unset;
        }
      }
      #Ecp_top_login {
        background-color: transparent;
        color: #bdafb3;
        width: 90px;
        cursor: pointer;
        height: 100%;

        .ecp_tn-tab {
          &:hover {
            background-color: transparent;
          }
        }
      }
      .ecp_tn-tab {
        width: 100%;
        height: 100%;
        padding: 0 2px;
        display: flex;
        justify-content: center;
        align-items: center;
        > i {
          padding: 0 3px !important;
          color: @sub-color;
        }
        &:hover {
          background-color: transparent;
        }
      }
      #Ecp_top_logout1,
      #Ecp_top_logout {
        .ecp_tn-tab {
          > i {
            color: #ff8400;
            height: 100%;
            line-height: @header-height;
            > span {
              right: unset;
              top: unset;
            }
          }
        }
      }
      .tn-topmenulist-a {
        border: none;
        box-shadow: 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 6px 16px 0 rgba(0, 0, 0, 0.08),
          0 9px 28px 8px rgba(0, 0, 0, 0.05);
        padding: 5px;
        .tn-text-list {
          border-bottom: none;
          & > li:last-child {
            border-bottom: none;
          }
        }
      }
      #Ecp_top_login_div21,
      #Ecp_top_login_laybox {
        padding: 0 !important;
      }
      #Ecp_top_login_div2 {
        padding-right: 20px !important;
      }
    }
  }
  .ecp_top-nav ~ .ecp_top-nav {
    display: none;
  }
  #Ecp_top_login_layer {
    right: 400px !important;
    left: unset !important;
    top: 60px !important;
    z-index: 1000;
    .login-alert-btn4 {
      display: none;
    }
  }
  .login_box_main_container {
    box-shadow: 0px 8px 24px 0px rgba(113, 123, 137, 0.31);
    border-radius: 3px;
    border: none;
    .login-alert {
      box-shadow: none;
    }
  }
  .outlogin_layerbox_bylx {
    border: none !important;
  }
  .login-alert-input-block {
    height: 36px;
    border: 1px solid #a0a9b9;
  }
  .login-alert-input,
  .login-alert-input-label {
    height: 34px !important;
    padding: 0 !important;
  }
  .login-alert-input {
    padding-left: 10px !important;
  }
  .login-alert-btns {
    & > a {
      height: 36px;
      line-height: 20px;
      font-size: 15px;
    }
    .login-alert-btn2,
    .login-alert-btn3 {
      border-radius: 2px;
      border: 1px solid @primary-color;
      transition: all 0.3s;
    }
    .login-alert-btn2 {
      background-color: @primary-color;
      color: #fff;
      &:hover {
        background-color: #196af1;
      }
    }
    .login-alert-btn3 {
      background-color: white;
      color: @primary-color !important;
      &:hover {
        background-color: @primary-color;
        color: #fff !important;
      }
    }
  }
  .login-alert-third-lines {
    display: flex;
    align-items: center;
  }
  .login-yzm {
    height: 36px;
  }
}
</style>
