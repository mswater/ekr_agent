<!--
 * @Author: LYM
 * @Date: 2023-10-13 15:26:06
 * @LastEditors: LYM
 * @LastEditTime: 2023-10-13 15:54:29
 * @Description: 新tab打开--页面头部布局
-->
<template>
  <div id="header" class="header">
    <div class="header-top">
      <div class="cnki-login-wrap main-content">
        <div :class="{ 'active-login': isLogin }" id="cnkiLogin"></div>
      </div>
      <n-modal v-model:show="showLogin">
        <n-card
          title="用户登录"
          :bordered="false"
          role="dialog"
          aria-modal="true"
          style="width: 400px; position: fixed; right: 10px; top: 50px"
        >
        </n-card>
      </n-modal>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { initHeaderLogin } from '@/layout/components/Header/index'
import { useLoginStore } from '@/stores/login'

const loginStore = useLoginStore()

loginStore.updateLoginStatus()

const isLogin = computed(() => loginStore.isLogin)

const showLogin = computed(() => {
  return loginStore.showLoginDialog
})

// 集成初始化cnki登录
initHeaderLogin()
</script>

<style scoped lang="less">
@header-top-height: 26px;

.header {
  width: 100%;
  height: @header-top-height;
  background-color: #fff;
  box-shadow: 0px 2px 10px 0px rgb(0 0 0 / 10%);
  position: relative;
  z-index: 1000; // cnki登录框层级问题
  .header-top {
    height: @header-top-height;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    border-bottom: 1px solid #e9e9e9;
  }
}
:deep(.n-card > .n-card-header .n-card-header__main) {
  font-weight: 600;
}

:deep(#cnkiLogin) {
  .ecp_top-nav {
    height: 25px;
    border: none;
    background-color: #ffffff;
    .ecp_tn-header {
      width: 100%;
    }
    .ecp_tn-nav,
    #Ecp_header_mycnki,
    #Ecp_header_ChargeCenter {
      display: none;
    }
    .tn-person-r {
      & > div {
        height: 25px;
        line-height: 25px;
        padding: 0 !important;
      }
      #ecp_top_login_de {
        padding-left: 5px !important;
        padding-right: 5px !important;
      }
      .ecp_tn-title {
        .tn-greeting {
          top: 0;
        }
        .ecp_tn-tab {
          padding-top: 0;
          padding-bottom: 0;
          line-height: 25px;
          & > i {
            padding: 0 !important;
            height: 25px !important;
            line-height: 25px !important;
          }
        }
        .ecp_tn-tab-user i {
          color: @sub-color;
        }
        .ecp_tn-tab-user:hover {
          background: none;
        }
        #Ecp_top_login i {
          color: @primary-color;
        }
      }
      .tn-topmenulist-a {
        border-color: rgba(91, 137, 226, 0.5);
      }
      .tn-topmenulist .tn-text-list li {
        border-color: rgba(91, 137, 226, 0.5);
        a:hover {
          background-color: @light-blue;
          color: @primary-color;
        }
      }
    }
  }
  #Ecp_top_logout_layer,
  #Ecp_top_logout_layer1 {
    top: 26px;
    right: 0px;
    left: inherit;
  }
  #Ecp_top_login_layer {
    right: 360px !important;
    left: unset !important;
    top: 26px !important;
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

.cnki-login-wrap {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  .item-link {
    margin-right: 16px;
    cursor: pointer;
    font-size: 12px;
    &:hover {
      color: @primary-color;
    }
  }
}
</style>
