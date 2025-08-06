<!--
 * @Description: 
 * @Author: Wu Fengmin
 * @Date: 2025-03-17 14:38:58
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-03-17 14:42:31
-->
<template>
  <span>
    <n-tooltip placement="top" trigger="hover">
      <template #trigger>
        <IconDownload
          class="download"
          @click="handleDownload"
          style="vertical-align: -1px"
        ></IconDownload>
      </template>
      <span>下载</span>
    </n-tooltip>
  </span>
</template>

<script lang="ts">
import { IconDownload } from '@/icons'
import { removeHtmlTag } from '@/utils'
import FileSaver from 'file-saver'
import html2canvas from 'html2canvas'
import { showChart, showKcContent } from './constant'
export default defineComponent({
  name: 'EkrQaDownload',
  props: {
    data: {
      type: Object,
      default: () => ({
        answer: '',
      }),
    },
    itemContentId: {
      type: String,
      default: '',
    },
  },
  components: { IconDownload },
  setup(props) {
    onMounted(() => {})
    const handleDownload = () => {
      const fileName =
        props.data.question.length > 30
          ? props.data.question.slice(0, 30) + '···'
          : props.data.question
      if (
        (props.data.type && showChart.includes(props.data.type)) ||
        showKcContent.includes(props.data.type)
      ) {
        const ele = document.getElementById(props.itemContentId)
        html2canvas(ele).then(function (canvas: { toDataURL: (arg0: string) => any }) {
          var imgData = canvas.toDataURL('image/png')
          var byteCharacters = atob(imgData.split(',')[1])
          var byteArrays = []
          for (var offset = 0; offset < byteCharacters.length; offset += 1024) {
            var slice = byteCharacters.slice(offset, offset + 1024)
            var byteNumbers = new Array(slice.length)
            for (var i = 0; i < slice.length; i++) {
              byteNumbers[i] = slice.charCodeAt(i)
            }
            var byteArray = new Uint8Array(byteNumbers)
            byteArrays.push(byteArray)
          }
          var blob = new Blob(byteArrays, { type: 'image/png' })
          FileSaver.saveAs(blob, `${fileName}.png`)
        })
      } else {
        if (props.data.answer) {
          const pureText = removeHtmlTag(props.data.answer)
          const blob = new Blob([pureText], {
            type: 'text/plain;charset=utf-8',
          })
          FileSaver.saveAs(blob, `${fileName}.txt`)
        }
      }
    }

    return {
      handleDownload,
    }
  },
})
</script>

<style lang="less" scoped></style>
