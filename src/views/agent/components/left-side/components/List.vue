<!--
 * @Description: 记录列表
 * @Author: Xie YiMing
 * @Date: 2025-04-30 10:12:24
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-18 14:50:28
-->
<template>
  <div class="list-container">
    <n-input
      class="mt15"
      placeholder="快速查找"
      v-model:value="searchQuery"
      clearable
      @keyup.enter.stop="onSearch"
      @clear="onClear"
    >
      <template #suffix>
        <n-button text @click="onSearch"><IconSearch></IconSearch></n-button>
      </template>
    </n-input>
    <div class="list mt15" v-loading="{ show: conversationListLoading }">
      <template v-if="conversationList?.length > 0">
        <n-space class="mb15" :justify="'space-between'">
          <span v-if="listType == 'manage'" class="type-btn" @click="listType = 'checkAll'"
            >管理</span
          >
          <div v-if="listType == 'checkAll'" class="dib">
            <n-checkbox
              class="type-btn"
              v-model:checked="checkAll"
              :indeterminate="indeterminate"
              @update:checked="handleCheckedAllChange"
            >
              全选
            </n-checkbox>
            <span
              :class="['delete-check', { 'active-color': checkedCount > 0 }]"
              @click="del('multiple')"
              ><IconDelete></IconDelete>删除</span
            >
            <span class="edit-icon" @click="listType = 'manage'">退出管理</span>
          </div>
          <span>共{{ conversationList.length || 0 }}条</span>
        </n-space>
        <n-scrollbar style="max-height: calc(100vh - 180px)">
          <n-checkbox-group :value="ids" @update:value="handleUpdateValue">
            <div
              v-for="item in conversationList"
              :key="item.sessionId"
              :class="['list-item', item.sessionId === agentStore.curSessionId ? 'active' : '']"
            >
              <n-checkbox v-if="listType == 'checkAll'" :value="item.sessionId"></n-checkbox>
              <n-ellipsis>
                <span @click="getHistory(item.sessionId, item.category)">{{ item.title }}</span>
                <template #tooltip>
                  <div style="max-width: 260px">
                    {{ item.title }}
                  </div>
                </template>
              </n-ellipsis>
              <div class="btn-group">
                <n-tooltip placement="bottom" trigger="hover">
                  <template #trigger>
                    <n-button size="tiny" @click="edit(item)"
                      ><IconEditLine></IconEditLine
                    ></n-button>
                  </template>
                  <span>重命名</span>
                </n-tooltip>
                <n-tooltip placement="bottom" trigger="hover">
                  <template #trigger>
                    <n-button size="tiny" @click="del('single', item)"
                      ><IconDelete></IconDelete
                    ></n-button>
                  </template>
                  <span>删除</span>
                </n-tooltip>
              </div>
            </div>
          </n-checkbox-group>
        </n-scrollbar>
      </template>
      <EkrEmptyList v-else-if="!conversationListLoading" style="margin-top: 20px"> </EkrEmptyList>
    </div>
    <!-- 重命名 -->
    <EkrDialog v-model:isShow="renameDialog" title="重命名" width="550px" :hasFooterButtons="false">
      <n-form
        ref="formRef"
        :model="model"
        :rules="rules"
        label-placement="left"
        label-width="auto"
        require-mark-placement="right-hanging"
        size="medium"
      >
        <n-form-item label="会话名称" path="title">
          <n-input v-model:value="model.name" placeholder="请输入名称" maxlength="180" show-count />
        </n-form-item>
      </n-form>
      <div class="footer-buttons">
        <n-button type="primary" ghost @click="onCancel">取消</n-button>
        <n-button
          type="primary"
          @click="onConfirm"
          :loading="renameLoading"
          :disabled="renameLoading"
          >确定</n-button
        >
      </div>
    </EkrDialog>
  </div>
</template>
<script setup lang="ts">
import AgentApi from '@/api/agent/AgentApi'
import KcQaApi from '@/api/kc-qa/KcQaApi'
import { IconDelete, IconEditLine, IconSearch } from '@/icons'
import { gAlertWarning } from '@/plugins/naiveALert'
import { gMessageError, gMessageSuccess, gMessageWarning } from '@/plugins/naiveMessage'
import { useAgentStore } from '@/stores/agent/index'
import type { FormInst } from 'naive-ui'

const agentStore = useAgentStore()
const router = useRouter()
const checkAll = ref(false)
const indeterminate = ref(false)
const listType = ref('manage')
const ids = ref([] as any)
const checkedCount = ref(0)
const renameLoading = ref(false)
const searchQuery = ref('')

// 获取会话列表
const originalConversationList = ref<any[]>([])
const conversationList = ref<any[]>([])
const conversationListLoading = ref(false)
const getConversationList = async () => {
  conversationListLoading.value = true
  const [error, res] = await KcQaApi.getHistoryRecodeList({
    category: '',
  })
  conversationListLoading.value = false
  if (!error && res.data) {
    originalConversationList.value = res.data.list || []
    conversationList.value = [...originalConversationList.value]
  }
}

// 快速检索
const onSearch = () => {
  if (!searchQuery.value?.trim()) {
    gMessageWarning({
      content: '请输入检索词！',
    })
    conversationList.value = [...originalConversationList.value]
    return
  }
  conversationList.value = originalConversationList.value.filter(item =>
    item.title.includes(searchQuery.value)
  )
}
const onClear = () => {
  searchQuery.value = ''
  conversationList.value = [...originalConversationList.value]
}

watch(
  () => searchQuery.value?.trim(),
  val => {
    if (val === '') {
      onClear()
    }
  }
)

// 重命名
const renameDialog = ref(false)
const formRef = ref<FormInst | null>(null)
const model = ref({
  id: '',
  name: '',
})
const rules = {
  name: [
    {
      required: true,
      validator(rule: any, value: string) {
        if (!(value && value.trim())) {
          return new Error('请输入名称')
        } else {
          return true
        }
      },
      trigger: ['blur', 'input'],
    },
  ],
}
// 编辑
const edit = async (data: { sessionId: string; title: string }) => {
  model.value.id = data.sessionId
  model.value.name = data.title
  renameDialog.value = true
}
// 重命名
const onConfirm = () => {
  formRef.value?.validate(async (errors: any) => {
    if (!errors) {
      renameLoading.value = true
      const [error, res] = await AgentApi.renameQuestion({
        id: model.value.id,
        title: model.value.name,
      })
      renameLoading.value = false
      if (!error && res.code === 200) {
        renameDialog.value = false
        gMessageSuccess({
          content: '重命名成功',
        })
        getConversationList()
      } else {
        gMessageSuccess({
          content: '重命名失败',
        })
      }
    }
  })
}
// 取消
const onCancel = () => {
  renameDialog.value = false
  renameLoading.value = false
}
// 批量选择
const handleUpdateValue = (value: string[]) => {
  ids.value = value
  checkedCount.value = value.length
  indeterminate.value = checkedCount.value > 0 && checkedCount.value < conversationList.value.length

  if (conversationList.value.length === checkedCount.value) {
    checkAll.value = true
  }

  if (checkedCount.value === 0) {
    checkAll.value = false
  }
}
// 全选
const handleCheckedAllChange = (checked: boolean) => {
  indeterminate.value = false
  checkAll.value = checked

  if (checkAll.value) {
    ids.value = conversationList.value.map((item: any) => item.sessionId)
  } else {
    ids.value.length = 0
  }
}
// 删除
const del = (type: string, item?: any) => {
  const params = {
    ids: '',
  }

  if (item && type === 'single') {
    params.ids = item.sessionId
  } else {
    params.ids = ids.value.join(';')
  }

  if (type === 'multiple' && params.ids === '') {
    gMessageWarning({
      content: '请选择要删除的会话记录！',
    })
    return
  }

  gAlertWarning({
    title: '删除',
    content: `删除后，记录将不可恢复。确认删除${type === 'single' ? '该条' : '选中的'}记录吗？`,
    onPositiveClick: async () => {
      const [error, res] = await KcQaApi.delHistoryRecode(params)
      if (error) return
      if (res.code === 200) {
        gMessageSuccess({
          content: '删除成功',
        })
        indeterminate.value = false
        checkAll.value = false
        getConversationList()
        listType.value = 'manage'
      } else {
        gMessageError({
          content: '删除失败',
        })
      }
    },
    onNegativeClick: () => {
      console.log('取消')
    },
  })
}
// 查看历史记录
const getHistory = async (sessionId: string, category: string) => {
  // 记录会话ID
  agentStore.curSessionId = sessionId
  agentStore.changedLeftSession = sessionId
  let path = ''
  switch (category) {
    case 'competitive_analysis':
      path = '/agent/competition'
      break
    case 'technology_tracking':
      path = '/agent/technicalTracking'
      break
    case 'company_analysis':
      path = '/agent/company'
      break
    case 'area_analysis':
      path = '/agent/region'
      break
    default:
      path = '/agent/qaOnly'
  }
  router.push({
    path,
    query: {},
  })
}

onMounted(() => {
  getConversationList()
})

defineExpose({ getConversationList })
</script>
<style lang="less" scoped>
@size-18: 18px;
@mt15: 15px;
@active-color: #4344e7;
@icon-color: #748095;
@mb15: 15px;
.list-container {
  .size-18 {
    font-size: @size-18;
  }
  .mt15 {
    margin-top: @mt15;
  }
  .mb15 {
    margin-bottom: @mb15;
  }
  .mt7 {
    margin-top: 7px;
  }
  .dib {
    display: inline-block;
  }
  .list {
    min-height: 200px;
    .type-btn,
    .delete-check {
      cursor: pointer;
      &:hover {
        color: @active-color;
      }
      &.active-color {
        color: @active-color;
      }
    }
    .type-btn {
      margin-left: 5px;
    }
    .edit-icon {
      color: #999;
      margin-left: 10px;
      cursor: pointer;
      &:hover {
        color: @active-color;
      }
    }
    .list-item {
      display: flex;
      align-items: center;
      position: relative;
      height: 33px;
      line-height: 33px;
      padding: 0 5px;
      text-align: left;
      cursor: pointer;
      &:hover {
        background: #ebeffa;
        border-radius: 6px;
        .btn-group {
          display: block;
        }
      }
      &.active {
        background: #ebeffa;
        border-radius: 6px;
      }
      .n-checkbox {
        margin-right: 5px;
      }
      .btn-group {
        display: none;
        position: absolute;
        right: 0;
        top: 0;
        z-index: 1;
        width: 80px;
        height: 33px;
        text-align: right;
        margin-right: 5px;
        background: linear-gradient(to right, rgba(235, 239, 250, 0.38), #ebeffa 25%);
        .n-button {
          --n-border: none !important;
          --n-border-hover: none !important;
          &:hover {
            background-color: #d1dfff;
            color: @active-color;
          }
        }
      }
    }
  }
}

.footer-buttons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  :deep(.n-button) {
    min-width: 90px;
    & + .n-button {
      margin-left: 10px;
    }
  }
}
</style>
