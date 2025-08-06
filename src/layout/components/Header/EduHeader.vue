<!--
 * @Description: 高校版页面头部
 * @Author: Chen Fengtao
 * @Date: 2023-02-24 14:08:24
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-06-11 15:48:29
-->
<template>
  <n-menu
    class="header-menu"
    v-model:value="activeKey"
    mode="horizontal"
    :inverted="false"
    :options="menuOptions"
    :dropdown-props="{ inverted: false, showArrow: false }"
    @update:value="handleUpdateValue"
  />
  <div class="header-item manage">
    <n-button text>
      <router-link to="/dashboard">展示大屏</router-link>
    </n-button>
    <n-button text style="margin-left: 20px">
      <router-link to="/manage">管理账号</router-link>
    </n-button>
  </div>
</template>

<script lang="ts" setup>
import { gMessageInfo } from '@/plugins/naiveMessage'
import { useLoginStore } from '@/stores/login'
import { encrypt } from '@/utils/smCrypto'
import type { MenuOption } from 'naive-ui'
import { RouterLink } from 'vue-router'

const route = useRoute()

const loginStore = useLoginStore()
loginStore.updateLoginStatus()

const eduDomain = 'https://kjqytest.cnki.net/new/edu'
const menuOptions: MenuOption[] = [
  {
    label: renderMenuRoute(eduDomain + '/', '首页', true, '_self'),
    key: '/home',
  },
  {
    label: renderMenuRoute(eduDomain + '/subject-service', '学科服务', true, '_self'),
    key: '/subject-service',
  },
  {
    label: renderMenuRoute('', '服务内容'),
    key: '/service-content',
    children: [
      {
        label: renderMenuRoute(eduDomain + '/service-content/index', '信息咨询', true, '_self'),
        key: '/service-content/index',
      },
      {
        label: renderMenuRoute('/search', '专利检索', false, '_blank'),
        key: '/search',
      },
      {
        label: renderMenuRoute('/report', '专利分析', false, '_blank'),
        key: 'OperationAnalysis',
      },
      {
        label: renderMenuRoute('/technicalDisclosure', 'AI技术交底书', false, '_blank'),
        key: '/technicalDisclosure',
      },
      {
        label: renderMenuRoute('/workbench/patentProposal', '申请前评估', false, '_blank'),
        key: '/workbench/patentProposal',
      },
    ],
  },
  {
    label: renderMenuRoute('', '成果展示', true, '_self'),
    key: '/achievement',
    children: [
      {
        label: renderMenuRoute(
          eduDomain + '/achievement/newly-released',
          '最新公开',
          true,
          '_self'
        ),
        key: '/achievement/newly-released',
      },
      {
        label: renderMenuRoute(
          eduDomain + '/achievement/latest-authorizations',
          '最新授权',
          true,
          '_self'
        ),
        key: '/achievement/latest-authorizations',
      },
      {
        label: renderMenuRoute(
          eduDomain + '/achievement/highly-cited',
          '高被引专利',
          true,
          '_self'
        ),
        key: '/achievement/highly-cited',
      },
      {
        label: renderMenuRoute(eduDomain + '/achievement/high-value', '高价值专利', true, '_self'),
        key: '/achievement/high-value',
      },
    ],
  },
  {
    label: renderMenuRoute(eduDomain + '/resource-nav', '资源导航', true),
    key: '/resource-nav',
  },
  {
    label: renderMenuRoute(eduDomain + '/patent-briefing', '专利简报', true),
    key: '/patent-briefing',
  },
  {
    label: renderMenuRoute(eduDomain + '/education-training', '教育培训', true),
    key: '/education-training',
  },
  {
    label: renderMenuRoute(eduDomain + '/about', '关于我们', true),
    key: '/about',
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

function handleUpdateValue(key: string) {
  activeKey.value = key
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
          href: formatPath(path),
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

function formatPath(path: string) {
  const query = `edu=${encrypt('customizedCode=hit')}`
  return !path.includes(eduDomain) ? path + '?' + query : path
}
</script>

<style scoped lang="less">
@text-color: #333;
@menu-hover-color: #ffffff;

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
  // border-bottom: 1px solid #dbdcdd;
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
        // &::after {
        //   content: '';
        //   width: 30px;
        //   height: 3px;
        //   background: linear-gradient(90deg, #ffe6d5 0%, #deaf80 100%);
        //   position: absolute;
        //   bottom: 18px;
        //   left: calc(50% - 15px);
        // }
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
      &.manage {
        :deep(.n-button) {
          color: #ffffff;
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
    min-width: 500px;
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
        &.manage {
          :deep(.n-button) {
            color: #333639;
          }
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
