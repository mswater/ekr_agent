<!--
 * @Description: 登录框组件
 * @Author: Chen Fengtao
 * @Date: 2023-03-23 13:41:25
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-05-27 17:28:52
-->
<template>
  <div class="login-warp" @keyup.enter="handleLogin()">
    <div class="login-top clearfix">
      <span class="cn">登录</span>
      <span class="en">login</span>
    </div>
    <p class="tip">{{ errorMsg }}</p>
    <n-form
      ref="loginFormRef"
      :model="loginForm"
      :rules="loginRules"
      :show-require-mark="false"
      :disabled="loading || ipLoading"
    >
      <n-form-item path="username">
        <template #label> <IconUser></IconUser> 账号：</template>
        <n-input v-model:value="loginForm.username" placeholder="请输入手机号/邮箱"> </n-input>
      </n-form-item>
      <n-form-item path="password" label="密码">
        <template #label> <IconLock></IconLock> 密码：</template>
        <n-input
          type="password"
          v-model:value="loginForm.password"
          placeholder="请输入密码"
          show-password-on="mousedown"
        >
        </n-input>
      </n-form-item>
      <n-form-item path="agreement" label="">
        <n-checkbox v-model:checked="loginForm.agreement">
          登录即同意<span class="agreement" @click.stop="linkToUseAgreement">中国知网使用协议</span>
          、
          <span class="agreement" @click.stop="linkToPrivacyAgreement">隐私政策</span>
        </n-checkbox>
      </n-form-item>
      <n-form-item>
        <n-flex style="width: 100%">
          <div class="submit-btn">
            <n-button
              color="#2371ef"
              :loading="loading"
              type="primary"
              @click="handleLogin"
              :disabled="ipLoading"
            >
              登录
            </n-button>
          </div>
          <div class="submit-btn" v-if="false">
            <n-button
              ghost
              color="#2371ef"
              :loading="ipLoading"
              @click="handleIPLogin"
              :disabled="loading"
            >
              IP登录
            </n-button>
          </div>
        </n-flex>
      </n-form-item>
    </n-form>
    <div class="clearfix">
      <span class="retrieve-password" @click="retrievePassword">找回密码</span>
      <router-link v-if="!isProfessional" to="/try-use" target="_blank" class="agreement try-use">
        无账号？去申请 <IconArrowRight></IconArrowRight>
      </router-link>
    </div>

    <!-- 隐私策略对话框 -->
    <n-modal
      v-model:show="showModal"
      preset="dialog"
      title="提示"
      positive-text="同意并登录"
      negative-text="取消"
      @positive-click="submitCallback"
      @negative-click="showModal = false"
      :show-icon="false"
      type="warning"
      class="agreement-modal"
    >
      <template #header>提示</template>
      请确认阅读并同意
      <span class="agreement" @click.stop="linkToUseAgreement">中国知网使用协议</span>
      、
      <span class="agreement" @click.stop="linkToPrivacyAgreement">隐私政策</span>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { IconArrowRight, IconLock, IconUser } from '@/icons'
import { useCommonStore } from '@/stores/common'
import { useLoginStore } from '@/stores/login'
import { removeAll, removeAllSessionStorage } from '@/utils'
import type { FormInst } from 'naive-ui'

const commonStore = useCommonStore()
const { isProfessional } = storeToRefs(commonStore)

// 清空storage
removeAll()
removeAllSessionStorage()

let loading = ref<boolean>(false)
let ipLoading = ref<boolean>(false)

const router = useRouter()
const route = useRoute()

const loginForm = reactive({
  username: '',
  password: '',
  agreement: false,
})

const loginRules = reactive({
  username: [{ required: true, message: '请输入用户名', trigger: ['blur', 'input'] }],
  password: [{ required: true, message: '请输入密码', trigger: ['blur', 'input'] }],
})

// 登录相关的store
const loginStore = useLoginStore()
loginStore.clearRightInfo()
loginStore.$reset() // 重置store

const loginFormRef = ref<FormInst | null>(null)
const loginType = ref<'NamePassLogin' | 'IPLogin'>('NamePassLogin')
// 登录
const errorMsg = ref('')
const successCallback = (isSuccess?: boolean, msg?: string) => {
  loading.value = false
  ipLoading.value = false
  errorMsg.value = ''
  if (isSuccess) {
    console.log('登录成功', route.query.redirect)
    const redirectUrl = route.query.redirect as string

    const path = updateTimestamp(redirectUrl || '')

    router.push(redirectUrl ? path : '/')
    // if (loginStore.rightCodeList?.includes(ERightTypesForCode.ProReview)) {
    //   router.push((route.query.redirect as string) || '/professional/search/fusion')
    // } else {
    //   router.push((route.query.redirect as string) || '/search')
    // }
  } else if (msg) {
    errorMsg.value = msg
  }
}
const handleLogin = () => {
  if (showAgreementDialog()) {
    return
  }
  loginFormRef.value?.validate(errors => {
    if (!errors) {
      loading.value = true
      loginType.value = 'NamePassLogin'
      login('NamePassLogin')
    }
  })
}
const handleIPLogin = () => {
  if (showAgreementDialog()) {
    return
  }
  loginFormRef.value?.validate(errors => {
    if (!errors) {
      ipLoading.value = true
      loginType.value = 'IPLogin'
      login('IPLogin')
    }
  })
}
const login = (type: 'IPLogin' | 'NamePassLogin') => {
  loginStore.accountLogin(loginForm, type, successCallback)
}
const showAgreementDialog = () => {
  const isShow =
    !loginForm.agreement && loginForm.username.length > 0 && loginForm.password.length > 0
  if (isShow) {
    showModal.value = true
  }
  return isShow
}

// 隐私协议
function linkToUseAgreement() {
  window.open('https://my.cnki.net/cnkiAgreement/cnkiUseAgreement.html', '_blank')
}
function linkToPrivacyAgreement() {
  window.open('https://my.cnki.net/cnkiAgreement/cnkiPrivacyAgreement.html', '_blank')
}

/**
 * 打开重置密码页面
 *
 * 打开一个新的浏览器窗口或标签页，加载重置密码页面的URL
 */
const retrievePassword = () => {
  window.open('https://my.cnki.net/mycnki/forgetPassword.html', '_blank')
}

const showModal = ref(false)
const submitCallback = () => {
  loginForm.agreement = true
  if (loginType.value === 'NamePassLogin') {
    handleLogin()
  } else {
    handleIPLogin()
  }
  showModal.value = false
}

function updateTimestamp(redirectUrl: string): string {
  // 当前时间戳（毫秒）
  const newTimestamp = 'timestamp=' + Date.now()

  // 检查是否包含 timestamp=
  if (redirectUrl.includes('timestamp=')) {
    // 如果包含其他 timestamp 值，可以选择替换或保留
    // 这里选择替换
    return redirectUrl.replace(/timestamp=\d+/i, newTimestamp)
  } else {
    // 不包含任何 timestamp，添加新的
    const separator = redirectUrl.includes('?') ? '&' : '?'
    return redirectUrl + separator + newTimestamp
  }
}
</script>

<style scoped lang="less">
.login-warp {
  padding: 50px 40px 30px;
  .login-top {
    font-size: 24px;
    margin-bottom: 25px;
    .cn {
      float: left;
      font-weight: bold;
      color: #333333;
      background: linear-gradient(90deg, #ffe6d5 0%, #deaf80 100%) no-repeat left bottom;
      background-size: 100% 10px;
      margin-right: 5px;
    }
    .en {
      float: left;
      color: #5b7dc2;
      opacity: 0.2;
      line-height: 40px;
      margin-top: 5px;
    }
  }
  .tip {
    color: red;
    margin-bottom: 5px;
  }
  :deep(.n-form) {
    .n-form-item {
      --n-feedback-height: 20px !important;
    }
    .n-form-item-label__text {
      .icon {
        font-size: 18px;
        color: #999;
      }
    }
    .n-input {
      --n-color: transparent !important;
      --n-border-hover: 1px solid #196af1;
      --n-border-focus: 1px solid #196af1;
      --n-box-shadow-focus-error: none !important;
      --n-border-radius: 0 !important;
      .n-input__border,
      .n-input__state-border {
        border-top: none !important;
        border-left: none !important;
        border-right: none !important;
        box-shadow: none;
      }
      &.n-input.n-input--error-status:not(.n-input--disabled) .n-input__state-border {
        border: var(--n-border-error);
      }
      .n-input-wrapper {
        background-color: #fff;
      }
      .n-input__input {
        input {
          &:-moz-autofill {
            background-color: rgba(255, 255, 255, 1) !important; /* 替换为目标背景颜色 */
            color: #333 !important; /* 替换为目标字体颜色 */
          }
          &:-webkit-autofill {
            -webkit-box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 1) inset;
            box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 1) inset;
            -webkit-text-fill-color: #333;
          }
        }
      }
    }
  }
  .submit-btn {
    width: 100%;
    &:first-child {
      margin-top: 0px;
    }
    margin-top: 20px;
    .n-button {
      width: 100%;
    }
  }
  .agreement {
    color: #3d6feb;
    cursor: pointer;
  }
  .try-use {
    float: right;
  }

  .retrieve-password {
    &:hover {
      color: @primary-color;
      cursor: pointer;
    }
  }
}
</style>
<style>
.agreement-modal {
  .agreement {
    color: #3d6feb;
    cursor: pointer;
  }
}
</style>
