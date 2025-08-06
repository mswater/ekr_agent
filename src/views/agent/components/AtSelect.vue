<!--
 * @Description: at选择框
 * @Author: qiaochi
 * @Date: 2024-12-27 13:46:03
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-05-13 09:52:58
-->
<template>
  <ul class="at-resource-list" ref="atResourceListRef">
    <li
      v-for="(item, index) in atSelectData"
      :key="item.code"
      :class="{ selected: index === selectedIndex }"
      @click="handleAt(item)"
    >
      {{ item.val }}
    </li>
  </ul>
</template>

<script>
import { ref } from 'vue'

export default {
  props: {
    atSelectData: {
      type: Array,
      required: true,
    },
  },
  setup(props, { emit }) {
    const selectedIndex = ref(0) // 当前选中项索引
    const atResourceListRef = ref()

    const handleKeyDown = event => {
      const maxIndex = props.atSelectData.length - 1
      if (event.key === 'ArrowDown') {
        // 向下
        selectedIndex.value = selectedIndex.value < maxIndex ? selectedIndex.value + 1 : 0
      } else if (event.key === 'ArrowUp') {
        // 向上
        selectedIndex.value = selectedIndex.value > 0 ? selectedIndex.value - 1 : maxIndex
      } else if (event.key === 'Enter') {
        event.preventDefault()
        // 回车选中
        if (selectedIndex.value >= 0 && selectedIndex.value <= maxIndex) {
          handleAt(props.atSelectData[selectedIndex.value])
        }
      }
    }

    const handleAt = item => {
      emit('handleAt', item)
    }

    onMounted(() => {
      document.addEventListener('keydown', handleKeyDown)
    })

    onBeforeUnmount(() => {
      document.removeEventListener('keydown', handleKeyDown)
    })

    return {
      selectedIndex,
      handleKeyDown,
      handleAt,
      atResourceListRef,
    }
  },
}
</script>

<style>
.at-resource-list {
  list-style: none;
  padding: 0;
  margin: 0;
  &:focus-visible {
    outline: none;
    background: #0052d9;
  }
  min-width: 100px;
}

.at-resource-list li {
  padding: 8px 12px;
  cursor: pointer;
}

.at-resource-list li.selected {
  background-color: #0052d9;
  color: white;
}
</style>
