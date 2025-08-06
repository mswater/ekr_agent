<!--
 * @Description: 标签
 * @Author: liqingying
 * @Date: 2023-07-25 17:37:18
 * @LastEditors: Xie YiMing
 * @LastEditTime: 2025-04-02 14:18:43
-->
<template>
  <n-tag
    class="ekr-tag"
    :class="{ 'ekr-tag--small': size === 'small', 'ekr-tag--mini': size === 'mini' }"
    :bordered="bordered"
    :round="round"
    :color="tagColor"
  >
    <span>{{ name }}</span>
  </n-tag>
</template>

<script lang="ts">
export default defineComponent({
  name: 'EkrTag',
  props: {
    name: {
      type: String,
      default: '',
    },
    bordered: {
      type: Boolean,
      default: true,
    },
    round: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      default: 'medium',
    },
    colors: {
      type: Array<string>,
      default: ['#5B6AC5', '#FFFFFF', '#5B6AC5'],
    },
  },
  setup(props) {
    const typeColors = [
      ['#5B6AC5', '#FFFFFF', '#5B6AC5'],
      ['#C55BA1', '#FFFFFF', '#C55BA1'],
      ['#5BC5C1', '#FFFFFF', '#5BC5C1'],
      ['#E2F5E4', '#49AD55', '#E2F5E4'],
    ]
    const tagColors: any = {
      中文期刊: typeColors[0],
      外文期刊: typeColors[1],
      报纸: typeColors[2],
      公开: typeColors[3],
    }

    const tagColor = computed(() => {
      if (tagColors[props.name]) {
        return {
          color: tagColors[props.name][0],
          textColor: tagColors[props.name][1],
          borderColor: tagColors[props.name][2] || tagColors[props.name][0],
        }
      } else {
        return { color: props.colors[0], textColor: props.colors[1], borderColor: props.colors[2] }
      }
    })

    return {
      tagColor,
    }
  },
})
</script>

<style lang="less" scoped>
.ekr-tag {
  height: 28px;
  padding: 0 12px;
  justify-content: center;
  & + .ekr-tag {
    margin-left: 15px;
  }
  &.ekr-tag--small {
    height: 24px;
    padding: 0 8px;
    font-size: 12px;
    & + .ekr-tag {
      margin-left: 10px;
    }
  }
  &.ekr-tag--mini {
    height: 18px;
    padding: 0 7px;
    font-size: 12px;
    & + .ekr-tag {
      margin-left: 10px;
    }
  }
}
</style>
