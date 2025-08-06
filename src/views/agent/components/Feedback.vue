<!--
 * @Description: 用户反馈
 * @Author: Xie YiMing
 * @Date: 2025-05-13 13:59:28
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 15:52:53
-->
<template>
  <div class="feedback-container">
    <!-- <h3 class="feedback-title"><span text="用户反馈">用户反馈</span></h3> -->
    <n-form ref="formRef" :model="formValue" :rules="rules" size="large" label-placement="top">
      <n-form-item path="feedbackType">
        <template #label>
          <n-text>反馈类型<span class="optional">（单选）</span></n-text>
        </template>
        <n-radio-group v-model:value="formValue.feedbackType" name="feedbackType">
          <n-radio
            v-for="item in formValue.feedbackTypes"
            :key="item"
            :value="item"
            :label="item"
          />
        </n-radio-group>
      </n-form-item>
      <n-form-item>
        <template #label>
          <n-text>问题描述<span class="optional">（选填）</span></n-text>
        </template>
        <n-input
          class="width"
          v-model:value="formValue.content"
          type="textarea"
          minlength="4"
          maxlength="200"
          :autosize="{ minRows: 4 }"
          show-count
          placeholder="请描述你遇到的问题"
        />
      </n-form-item>
      <n-form-item>
        <template #label>
          <n-text>上传问题截图<span class="optional">（选填）</span></n-text>
        </template>
        <div class="upload-wrap">
          <div class="pics">
            <n-upload
              action=""
              ref="tmpUpload"
              :default-file-list="formValue.previewFileList"
              list-type="image-card"
              :max="4"
              multiple
              :custom-request="customRequest"
              @preview="handlePreview"
              @before-upload="(options: any ) => beforeUpload(options)"
              accept="image/jpeg, image/jpg, image/png"
              @update:file-list="onFileListChange"
            />
            <n-modal
              v-model:show="formValue.showModal"
              preset="card"
              style="width: 600px"
              title="预览"
            >
              <img :src="formValue.previewImageUrl" style="width: 100%" />
            </n-modal>
          </div>
          <p class="tips">（图片格式：JPEG/JPG/PNG，大小不超过2M，最多可上传4张）</p>
        </div>
      </n-form-item>
      <n-form-item>
        <template #label>
          <n-text>联系方式<span class="optional">（选填）</span></n-text>
        </template>
        <n-input
          class="width"
          v-model:value="formValue.contactInfo"
          placeholder="请留下您的邮箱/手机/QQ号"
        />
      </n-form-item>
      <div class="footer-buttons">
        <n-button type="primary" ghost @click="cancel()">取消</n-button>
        <n-button type="primary" @click="handleSubmit()" :disabled="formValue.feedbackType == ''"
          >提交</n-button
        >
      </div>
    </n-form>
  </div>
</template>
<script lang="ts" setup>
import AgentApi from '@/api/agent/AgentApi'
import { reactive, ref } from 'vue'
import type { UploadCustomRequestOptions, UploadFileInfo, UploadInst } from 'naive-ui'
import { gMessageSuccess, gMessageWarning } from '@/plugins/naiveMessage'

const emit = defineEmits(['onConfirm'])

const formValue = reactive({
  feedbackType: '',
  feedbackTypes: [] as any,
  contactInfo: '',
  problemDescription: '',
  previewFileList: ref<UploadFileInfo[]>([]),
  showModal: false,
  previewImageUrl: '',
  file: null as any,
  list: [] as any,
})
const tmpUpload = ref<UploadInst | null>(null)

const rules = {
  feedbackType: {
    required: true,
    message: '请选择反馈类型',
    trigger: ['change'],
  },
}

const getFeedbackTypesList = async () => {
  const [err, res] = await AgentApi.getFeedbackTypes({
    category: '智能体反馈类型',
  })
  if (err) return
  if (res.code === 200) {
    formValue.feedbackTypes = res.data
  }
}

// 上传
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const customRequest = async (options: UploadCustomRequestOptions) => {}

// 预览图片
const handlePreview = (file: UploadFileInfo) => {
  const { url } = file
  formValue.previewImageUrl = url as string
  formValue.showModal = true
}

// 上传校验
const beforeUpload = (data: any) => {
  const { file } = data || {}

  if (file?.type && !/image\/(jpg|jpeg|png|webp)$/i.test(file.type)) {
    gMessageWarning({
      content: '图片必须为PNG，JPG，JPEG，WEBP格式！',
    })
    tmpUpload.value?.clear()
    return false
  }

  if (file?.size && file.size / 1024 / 1024 > 2) {
    gMessageWarning({
      content: '图片大小不能超过2MB！',
    })

    tmpUpload.value?.clear()
    return false
  }

  return true
}

const onFileListChange = (fileList: UploadFileInfo[]) => {
  formValue.list = fileList.map((item: any) => item.file)
  console.log(fileList, formValue.list, 'fileList')
}
// 提交反馈
const formRef = ref()
const handleSubmit = () => {
  formRef.value?.validate(async (errors: any) => {
    if (!errors) {
      const form = new FormData()
      form.append('feedbackType', formValue.feedbackType) // 反馈类型
      form.append('problemDescription', formValue.problemDescription) // 问题描述
      formValue.list.forEach((item: any) => {
        form.append('list', item)
      }) // 图片
      form.append('contactInfo', formValue.contactInfo) // 联系方式

      form.append('url', window.location.href)
      form.append('theme', '智能体问题反馈')

      const [err, res] = await AgentApi.uploadUserFeedback(form)
      if (err) return
      if (res.code === 200) {
        gMessageSuccess({
          content: '提交成功!',
        })
        emit('onConfirm', false)
      } else {
        gMessageWarning({
          content: res.msg || '提交失败!',
        })
      }
    } else {
      console.log(errors, 'errors')
    }
  })
}
const cancel = () => {
  emit('onConfirm', false)
}

onMounted(() => {
  getFeedbackTypesList()
})
</script>
<style lang="less" scoped>
.feedback-container {
  height: 100%;
  width: 100%;
  min-width: 800px;
  .feedback-title {
    font-size: 26px;
    text-align: center;
    margin-bottom: 20px;
    font-weight: bold;
    span {
      position: relative;
      color: #7a38fc;
      &::before {
        content: attr(text);
        position: absolute;
        z-index: 10;
        color: #0953fd;
        -webkit-mask: linear-gradient(to right, #7a38fc, transparent);
      }
    }
  }
  .n-form {
    padding: 0 20px;
    .n-radio {
      width: 50%;
      margin-bottom: 10px;
    }
    .n-text {
      color: #000;
      display: block;
      font-size: 16px;
      margin-bottom: 10px;
      .optional {
        color: #999;
      }
    }
    :deep(.n-form-item-label__asterisk) {
      font-size: 20px;
    }
    .tips {
      font-size: 12px;
      color: #999;
    }
    .width {
      width: 80%;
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
  }
}
</style>
