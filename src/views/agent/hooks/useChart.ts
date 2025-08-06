// import no_chart_data from '@/assets/images/analysis-empty.webp'
import { scaleLinear } from 'd3'
import { cloneDeep } from 'lodash-es'

const imgBase64 =
  'data:image/webp;base64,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'

// 图表暂无数据配置
export const graphic = {
  type: 'group',
  right: 'center',
  bottom: '30%',
  z: 0,
  children: [
    {
      type: 'text',
      left: 'center',
      top: 15,
      z: -100,
      invisible: false,
      style: {
        fill: '#748095',
        text: '暂无数据',
        font: '12px sans-serif',
      },
    },
    {
      type: 'image',
      left: 'center',
      bottom: '0',
      z: -100,
      invisible: false,
      style: {
        image: imgBase64,
        width: 100,
        height: 70,
      },
    },
  ],
}

export const sizeLinear = (
  val: number,
  domain: [number, number],
  range: [number, number] = [5, 50]
) => {
  const linear = scaleLinear().domain(domain).range(range)
  return linear(val)
}

// 筛出所有的作者节点h指数大小 返回max，min
export const filterH = (nodes: any) => {
  const arr: any = []
  let domain: any = []
  nodes?.forEach((item: any) => {
    if (item.attrs.type === 'author') {
      arr.push(Number(item.h))
    }
  })
  domain = [Math.min(...arr), Math.max(...arr)]
  nodes?.map((item: any) => {
    if (item.attrs.type === 'author' && item.h) {
      item.h = sizeLinear(item.h, domain, [40, 60])?.toFixed(0)
    }
    return item
  })
}

export function useChart() {
  const graphicRef = ref<any>(cloneDeep(graphic))

  const ROW_NUM = 4

  // 更新graphic true 不显示， false显示
  const updateGraphic = (flag: boolean) => {
    graphicRef.value.children = graphic.children.map((item: any) => {
      item.invisible = flag
      if (item.type === 'image') {
        item.style.image = imgBase64
      }
      return item
    })
    return graphicRef.value
  }

  /**
   * 格式化label，根据每行显示的字数，换行
   * @param rowWordNum {number} 每行显示的字数
   * @returns
   */
  const formatLabel = (label: string, rowWordNum: number = 6) => {
    let newParamsName = '' // 拼接后的新字符串
    const labelLength = label.length // 文本长度
    let rowNum = Math.ceil(labelLength / rowWordNum) // 显示的行数
    if (rowNum > ROW_NUM) {
      rowNum = ROW_NUM
      label = label.substring(0, rowNum * rowWordNum - 1) + '...'
    }

    if (labelLength > rowWordNum) {
      for (let i = 0; i < rowNum; i++) {
        let tempStr = '' // 每次截取的字符串
        const start = i * rowWordNum // 截取位置开始
        const end = start + rowWordNum // 截取位置结束

        // 最后一行的需要单独处理
        if (i === rowNum - 1) {
          tempStr = label.substring(start, labelLength)
        } else {
          tempStr = label.substring(start, end) + '\n'
        }
        newParamsName += tempStr
      }
    } else {
      newParamsName = label
    }
    return newParamsName
  }

  /**
   * 根据x轴label长度计算bottom高度
   * @param xAxisData {string[]} x轴数据
   * @param rowWordNum {number} 每行显示的字数
   * @returns
   */
  const calcXAxisBottom = (xAxisData: string[], rowWordNum: number = 6) => {
    const tempData = cloneDeep(xAxisData.map(item => item + ''))
    if (!tempData.length) {
      return '15%'
    }
    const len = Math.max(...tempData.map((item: any) => item.length))
    let colNumber = Math.ceil(len / rowWordNum)
    if (colNumber > ROW_NUM) colNumber = ROW_NUM
    return colNumber === 1 ? colNumber * 22 : colNumber * 18
  }

  const colorList = [
    '#417cf4 ',
    '#6459e4',
    '#825aff',
    '#9c6cf3',
    '#aa9fff',
    '#6d9ffe',
    '#28c3ff',
    '#45dbf7',
    '#fdca4e',
    '#c2a36a',
    '#fe9742',
    '#fe6b6b',
    '#6df7de',
    '#00e3b9',
    '#02cc9c',
    '#18b794',
  ]

  // size linear
  const sizeLinear = (val: number, minVal: number, maxVal: number) => {
    const linear = scaleLinear().domain([minVal, maxVal]).range([5, 50])
    return linear(val)
  }

  return {
    graphic: graphicRef,
    updateGraphic,
    formatLabel,
    calcXAxisBottom,
    colorList,
    sizeLinear,
  }
}
