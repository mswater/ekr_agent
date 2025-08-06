/*
 * @Description: echart图配置
 * @Author: Xie YiMing
 * @Date: 2023-03-17 10:41:09
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2023-05-10 10:44:24
 */
import type { IWordCloudProps } from '../types'

export const defaultColor = [
  '#16CAC2',
  '#E79B2E',
  '#16CAC2',
  '#4391FC',
  '#8F4DFF',
  '#4A9452',
  '#FF9C00',
  '#3AC371',
  '#FB5D60',
]

// 热搜词 options
export const useWordCloudOptions = (data: IWordCloudProps) => {
  const { seriesData, color, options, tooltip } = data || {}
  let itemColor = null

  // 默认值
  const defaultOpts = {
    gridSize: options?.gridSize || 20, // 网格大小，各项之间间距
    shape: options?.shape || 'circle', // 词云的形状，默认是 circle(圆形),可选的参数有cardioid（心形）diamond（菱形 正方形）triangle-forward、triangle（三角形） star（星形）pentagon （五边形）
    sizeRange: options?.sizeRange || [13, 27], // 字体大小范围
    rotationRange: options?.rotationRange || [0, 0], // 文字旋转角度范围,文本将被rotationStep 45在[-90,90]范围内随机旋转
    left: options?.left || 0,
    top: options?.top || 0,
    right: options?.right || 0,
    bottom: options?.bottom || 0,
    drawOutOfBound: options?.drawOutOfBound || false, // 是否渲染超出画布的文字
  }

  // 设置颜色
  if (color) {
    itemColor = Array.isArray(color)
      ? (v: { dataIndex: string | number }) => `${color?.[v.dataIndex]}`
      : color
  } else {
    itemColor = (v: { dataIndex: string | number }) => `${defaultColor?.[v.dataIndex]}`
  }

  const opts = {
    tooltip: {
      show: true,
      position: 'top',
      textStyle: {
        fontSize: 14,
      },
      ...tooltip,
    },
    series: [
      {
        type: 'wordCloud',
        width: '100%',
        height: '100%',
        data: seriesData,
        textStyle: {
          color: itemColor, // 字体颜色组
        },
        ...defaultOpts,
      },
    ],
  }
  return opts
}
