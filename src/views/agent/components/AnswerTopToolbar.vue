<!--
 * @Description: 回答顶部工具栏
 * @Author: Chen Fengtao
 * @Date: 2025-05-12 10:13:04
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-08-18 14:40:47
-->
<template>
  <div class="answer-top-toolbar">
    <div class="toolbar">
      <n-space :align="'center'" :size="[7, 0]">
        <n-tooltip v-if="showUnfold" placement="top" trigger="hover">
          <template #trigger>
            <n-button strong secondary circle type="info" size="small" @click="handleCloseReport">
              <IconArrowMore :class="{ rotate: !isClose }"></IconArrowMore>
            </n-button>
          </template>
          <span>{{ isClose ? '展开' : '收起' }}</span>
        </n-tooltip>
        <n-dropdown trigger="click" :options="options" @select="handleDownloadReport">
          <n-tooltip placement="top" trigger="hover">
            <template #trigger>
              <n-button strong secondary circle type="info" size="small" :loading="downloading">
                <IconDownload v-if="!downloading" />
              </n-button>
            </template>
            <span>下载</span>
          </n-tooltip>
        </n-dropdown>
        <n-tooltip placement="top" trigger="hover">
          <template #trigger>
            <n-button strong secondary circle type="info" size="small" @click="handleEditReport">
              <IconEditLine></IconEditLine>
            </n-button>
          </template>
          <span>编辑</span>
        </n-tooltip>
        <n-tooltip placement="top" trigger="hover">
          <template #trigger>
            <n-button
              strong
              secondary
              circle
              type="info"
              size="small"
              @click="handleToggleFullscreen"
            >
              <IconFullScreenLine></IconFullScreenLine>
            </n-button>
          </template>
          <span>{{ !isFullscreenFlag ? '放大' : '缩小' }}</span>
        </n-tooltip>
      </n-space>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IconArrowMore, IconDownload, IconFullScreenLine, IconEditLine } from '@/icons'
import { useAgentStore } from '@/stores/agent/index'
import { useFullscreen } from '@vueuse/core'
// import { useDownReportForAgent } from '../hooks/useEditReport'
import { downloadDoc, downloadPdf } from '@/api/common-api'

const agentStore = useAgentStore()

const props = defineProps({
  answerData: {
    type: Array as () => any,
    default: () => {},
    required: true,
  },
  fullScreenRef: {
    type: Object as () => any,
    default: () => null,
    required: true,
  },
  agentType: {
    type: String,
    default: '',
  },
  showUnfold: {
    type: Boolean,
    default: true,
  },
  isFullscreenFlag: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['on-edit-report', 'close-report', 'on-fullscreen'])

const fullscreenControls = ref<ReturnType<typeof useFullscreen> | null>(null)

// Watch for changes in fullScreenRef and initialize useFullscreen
watch(
  () => props.fullScreenRef,
  newRef => {
    if (newRef) {
      fullscreenControls.value = useFullscreen(newRef)
    }
  },
  { immediate: true }
)

const handleToggleFullscreen = () => {
  emit('on-fullscreen', true)
  // if (!fullscreenControls.value) return

  // const { isFullscreen, enter, exit } = fullscreenControls.value

  // if (isFullscreen) {
  //   exit()
  // } else {
  //   enter()
  // }

  // isFullscreenFlag.value = !isFullscreen
}

// 编辑报告
const handleEditReport = async () => {
  console.log('跳走-编辑页面')
  // if (props.editUrl) {
  //   window.open(props.editUrl, '_blank')
  //   return
  // }

  // const data = formatAnswerList(props.answerList)

  // const { success, message, editUrl } = await useEditReportForAgent(data)
  // if (success) {
  //   // Handle success case
  //   emit('on-edit-report', editUrl)
  // } else {
  //   // Handle error case
  //   console.error(message)
  // }
}

const agentName = computed(() => {
  return agentStore.atSelectData.find((item: any) => item.code === props.agentType)?.agentName
})

const formatAnswerList = (list: any[]) => {
  const tempList: any = list //.filter(item => item.type !== 'chart')

  const tempSectionList: any = []
  if (tempList.length && tempList[0].type !== 'title') {
    tempSectionList.push([
      {
        name: 'title',
        type: 'txt',
        val: '',
      },
      {
        name: 'para',
        type: 'list',
        val: [],
      },
    ])
  }
  for (let i = 0; i < tempList.length; i++) {
    console.log('tempList[i]', tempList[i])
    if (tempList[i].type === 'title') {
      tempSectionList.push([
        {
          name: 'title',
          type: 'txt',
          val: tempList[i].data.name,
        },
        {
          name: 'para',
          type: 'list',
          val: [],
        },
      ])
    }
    if (tempList[i].type === 'text') {
      tempSectionList[tempSectionList.length - 1][1].val.push([
        /* {
          name: 'content',
          type: 'txt',
          val: tempList[i].content,
        }, */
        {
          name: 'mymdTxt',
          type: 'markdownTxt',
          val: tempList[i].content,
        },
      ])
    }
    if (tempList[i].type === 'chart') {
      if (tempList[i].componentRef.chartRef?.getDataURL()) {
        tempSectionList[tempSectionList.length - 1][1].val.push([
          {
            name: 'pic',
            type: 'pic',
            val: tempList[i].componentRef.chartRef?.getDataURL(),
          },
          {
            name: 'mymdTxt',
            type: 'markdownTxt',
            val: '',
          },
        ])
      }
    }
  }

  return {
    title: agentName.value + '报告',
    list: [
      {
        name: 'docTitle',
        type: 'txt',
        val: agentName.value + '报告',
      },
      {
        name: 'section',
        type: 'list',
        val: tempSectionList,
      },
    ],
    source: agentName.value,
  }
}

// 下载报告
const downloading = ref(false)
const handleDownloadReport = async (fileType: string) => {
  // const data = formatAnswerList(props.answerList)
  // const params = {
  //   title: '报告',
  //   fileType,
  //   list: data.list,
  //   source: agentName.value,
  //   folderId: '',
  // } as any
  // downloading.value = true
  // await useDownReportForAgent(params)
  // downloading.value = false
  if (fileType === 'pdf') {
    downloadPdf({
      fileId: props.answerData.fileId,
    })
  } else {
    downloadDoc({
      fileId: props.answerData.fileId,
    })
  }
}

const options = [
  {
    label: 'DOCX',
    key: 'docx',
  },
  {
    label: 'PDF',
    key: 'pdf',
  },
]

// 展开收起
const isClose = ref(false)
const handleCloseReport = () => {
  isClose.value = !isClose.value
  emit('close-report', isClose.value)
}

watch(
  () => props.answerData,
  () => {
    isClose.value = props.answerData.isClose || false
  },
  { immediate: true }
)

defineExpose({
  isClose,
})

onMounted(() => {})
</script>

<style scoped lang="less">
.answer-top-toolbar {
  .toolbar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-bottom: 10px;
  }
}
.rotate {
  transform: rotate(180deg);
}
</style>
