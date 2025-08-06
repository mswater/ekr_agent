<!--
 * @Description: 问答承接页
 * @Author: Wu Fengmin
 * @Date: 2025-05-20 10:51:24
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-22 09:50:37
-->
<template>
  <component :is="getComponent(activeComponent)" :searchKey="searchKey" />
</template>
<script lang="ts" setup>
import reportComponent from '@/views/agent/competition/index.vue'
import technicalComponent from '@/views/agent/technical-tracking/index.vue'
import areaComponent from '@/views/agent/region/index.vue'
import componyComponent from '@/views/agent/company/index.vue'
import kcQaComponent from '@/views/agent/components/qa-only/index.vue'

const props = defineProps({
  searchKey: {
    type: String,
    default: '',
  },
  activeComponent: {
    type: String,
    default: '',
  },
})
const getComponent = (componentName: string) => {
  switch (componentName) {
    case 'competitive_analysis':
      return reportComponent
    case 'technology_tracking':
      return technicalComponent
    case 'area_analysis':
      return areaComponent
    case 'company_analysis':
      return componyComponent
    default:
      return kcQaComponent
  }
}
</script>
