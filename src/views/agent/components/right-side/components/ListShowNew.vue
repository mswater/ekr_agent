<!--
 * @Description:
 * @Author: Xie YiMing
 * @Date: 2025-04-02 14:49:19
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-06-06 15:59:39
-->
<template>
  <ul class="list-container">
    <!-- 已渲染的数据条目 -->
    <li v-for="(item, index) in props.sourceList" :key="index" class="list-item">
      <IconCheckLine v-show="item.listData !== ''"></IconCheckLine>
      {{ item.listData }}
      <div v-if="item.type === 'patent'" class="scroll-style">
        <n-scrollbar style="max-height: 490px">
          <div class="box-style" v-for="(patent, i) in item.patentList" :key="i">
            <div class="top">
              <span class="index">{{ i + 1 }}</span>
              <span class="fs16">{{ patent.openNumber }}</span>
              <EkrTag
                v-for="tag in patent.indexes"
                :key="tag"
                :name="tag"
                size="small"
                :colors="['#FCF1E4', '#DC7C08', '#FCF1E4']"
              ></EkrTag>
            </div>
            <p>
              <a :href="patent.href" target="_blank"
                ><n-ellipsis :line-clamp="2">{{ patent.title }}</n-ellipsis></a
              >
            </p>
            <p class="author">
              <n-ellipsis style="max-width: 270px"
                ><IconAuthorStudy></IconAuthorStudy>{{ patent.author }}</n-ellipsis
              >
            </p>
          </div>
        </n-scrollbar>
      </div>
      <div
        v-if="item.type === 'webpage' || item.type === 'patent' || item.type === 'literature'"
        class="scroll-style"
      >
        <n-scrollbar style="max-height: 280px">
          <div class="box-style webpage" v-for="(web, i) in item.webpageList" :key="i">
            <p>
              <a :href="web.url || 'javascript:;'" :target="web.url ? '_blank' : '_self'"
                ><span class="mr5">{{ i + 1 }}.</span><span v-html="web.title"></span
              ></a>
            </p>
            <p class="resource">
              <img v-if="web.logo" :src="web.logo" height="20" alt="" />
              {{ web.from }}
            </p>
          </div>
        </n-scrollbar>
      </div>
      <div v-if="item.type === 'document'" class="scroll-style">
        <n-scrollbar style="max-height: 290px">
          <div class="box-style doc" v-for="(doc, i) in item.documentList" :key="i">
            <span>{{ i + 1 }}.</span>
            <a
              v-if="doc.author.name !== ''"
              :href="doc.author.url || 'javascript:;'"
              :target="doc.author.url ? '_blank' : '_self'"
              >{{ doc.author.name }}.</a
            >
            <a
              v-if="doc.title.name !== ''"
              :href="doc.title.url || 'javascript:;'"
              :target="doc.title.url ? '_blank' : '_self'"
              >{{ doc.title.name }}.</a
            >
            <a
              v-if="doc.resCode.name !== ''"
              :href="doc.resCode.url || 'javascript:;'"
              :target="doc.resCode.url ? '_blank' : '_self'"
              >{{ doc.resCode.name }}.</a
            >
          </div>
        </n-scrollbar>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { IconAuthorStudy, IconCheckLine } from '@/icons'
import { onMounted, onUnmounted } from 'vue'

defineEmits(['finish', 'scrollToBottom'])

// 数据源（示例数据）
const props = defineProps({
  sourceList: {
    type: Array as () => any[],
    default: () => [],
  },
})

// 组件挂载时启动
onMounted(() => {
  // loadNextItem()
})

// 组件卸载时清除定时器
onUnmounted(() => {})
</script>

<style lang="less" scoped>
@import '../style.less';

.list-container {
  list-style: none;
  padding: 0;
}

.list-item {
  animation: fadeIn 0.3s forwards;
}

.loading-item {
  display: flex;
  align-items: center;
  color: #666;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid #ddd;
  border-top-color: #888;
  border-radius: 50%;
  margin-right: 8px;
  animation: spin 1s linear infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.resource {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #7c8697;
  margin-top: 5px;
  img {
    height: 20px;
    margin-right: 5px;
  }
}
.box-style {
  a:hover {
    color: @primary-color;
  }
}
</style>
