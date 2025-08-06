/*
 * @Description: 图表相关常量
 * @Author: Chen Fengtao
 * @Date: 2023-03-22 16:41:10
 * @LastEditors: Ma MengRu
 * @LastEditTime: 2025-02-27 16:10:00
 */

export const colorList = [
  '#5470c6',
  '#91cc75',
  '#fac858',
  '#73c0de',
  '#3ba272',
  '#fc8452',
  '#ee6666',
  '#9a60b4',
  '#6df7de',
  '#00e3b9',
  '#02cc9c',
  '#18b794',
  '#ea7ccc',
  '#fe9742',
  '#fe6b6b',
]

export const configColorsList = [
  {
    index: 0,
    colors: ['#1976D2', '#43B74B', '#FE9667', '#9c6cf3', '#aa9fff', '#6d9ffe'],
    viewImg: 'view1',
  },
  {
    index: 1,
    colors: ['#EB6A64', '#F6BC7D', '#EB965E', '#5ED0FF', '#6FC575', '#6CA9FF'],
    viewImg: 'view1',
  },
  {
    index: 2,
    colors: ['#5160EA', '#9FD867', '#ED7C2F', '#FFCE1C', '#A180F5', '#5EB9F5'],
    viewImg: 'view2',
  },
  {
    index: 3,
    colors: ['#3DB27B', '#52C6E6', '#3F6D84', '#D45655', '#FC82A4', '#CDCE12'],
    viewImg: 'view3',
  },
  {
    index: 4,
    colors: ['#B7DFCB', '#5ABAD1', '#3984B6 ', '#264992', '#161F63', '#CFE5B5'],
    viewImg: 'view4',
  },
]

/**
 * 格式化label，根据每行显示的字数，换行
 * @param rowWordNum {number} 每行显示的字数
 * @returns
 */
export const formatLabel = (label: string, rowWordNum: number = 6) => {
  const ROW_NUM = 4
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

// 图表y轴悬浮展示全部
export const extension = (params: any, type?: string, curEvent?: string, patentClaDesc?: any) => {
  // 注意这里，是以X轴显示内容过长为例，如果是y轴的话，需要把type == 'xAxis'改为yAxis
  // 判断是否创建过div框,如果创建过就不再创建了
  // 该div用来盛放文本显示内容的，方便对其悬浮位置进行处理
  const elementDiv: any = document.getElementById('extension')
  if (!elementDiv) {
    const div = document.createElement('div')
    div.setAttribute('id', 'extension')
    div.style.display = 'block'
    document.querySelector('html')?.appendChild(div)
  }
  if (curEvent === 'mouseover') {
    if (params.componentType == type) {
      const elementDiv: any = document.querySelector('#extension')
      //设置悬浮文本的位置以及样式
      const elementStyle =
        'position: absolute;z-index: 99999;color: #333;font-size: 12px;padding: 5px;display: inline;border-radius: 4px;background-color: #fff;box-shadow:0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05);'
      elementDiv.style.cssText = elementStyle
      let str = `<p>${params.value}</p>`
      if (patentClaDesc) {
        str += `<p style="margin-bottom:5px;width:220px;font-size:12px;line-height:14px;white-space:wrap;word-break:break-all;">${
          patentClaDesc[params.value] ?? ''
        }</p>`
      }
      elementDiv.innerHTML = str
      const htmlElement = document.querySelector('html')
      if (htmlElement) {
        htmlElement.onmousemove = function (event) {
          const elementDiv: any = document.querySelector('#extension')
          const xx = event.pageX - 10
          const yy = event.pageY + 15
          if (elementDiv) {
            elementDiv.style.top = yy + 'px'
            elementDiv.style.left = xx + 'px'
          }
        }
      }
    }
  }

  if (curEvent === 'mouseout') {
    if (params.componentType == type) {
      const elementDiv: any = document.querySelector('#extension')

      if (elementDiv) elementDiv.style.cssText = 'display:none'
    }
  }
}
