/**
 * @description 词云信息类型
 */
export interface IWordCloudProps {
  seriesData: { name: string; value: number }[]
  color?: string[] | string
  options?: ISeriesWordCloud
  tooltip?: any
}
/**
 * 词云Series配置类型接口
 */
export interface ISeriesWordCloud {
  type?: 'wordCloud' | undefined

  // 'circle', 'cardioid', 'diamond', 'triangle-forward', 'triangle', 'pentagon', 'star'
  shape?: 'circle' | undefined

  // Keep aspect ratio of maskImage or 1:1 for shapes
  keepAspect?: boolean | undefined

  // 蒙版图片
  maskImage?: any | null

  // 位置信息

  left?: string | number | undefined
  top?: string | number | undefined
  width?: string | number | undefined
  height?: string | number | undefined
  right?: string | number | undefined
  bottom?: string | number | undefined

  // 字体大小范围
  sizeRange?: [number, number] | undefined

  // 文本旋转范围和步长度数。文本将通过旋转在范围 [-90， 90] 中随机旋转步骤 45

  rotationRange?: [number, number] | undefined
  rotationStep?: number | undefined

  // 网格的大小（以像素为单位），用于标记画布的可用性
  // 网格大小越大，单词之间的差距越大。

  gridSize?: number | undefined

  // set to true to allow word to be drawn partly outside of the canvas.
  // Allow word bigger than the size of the canvas to be drawn
  // This option is supported since echarts-wordcloud@2.1.0
  drawOutOfBound?: boolean | undefined

  // if the font size is too large for the text to be displayed,
  // whether to shrink the text. If it is set to false, the text will
  // not be rendered. If it is set to true, the text will be shrinked.
  // This option is supported since echarts-wordcloud@2.1.0
  shrinkToFit?: boolean | undefined

  // If perform layout animation.
  // NOTE disable it will lead to UI blocking when there is lots of words.
  layoutAnimation?: boolean | undefined

  // Global text style
  textStyle?: {
    fontFamily?: string | undefined
    fontWeight?: string | undefined
    // Color can be a callback function or a color string
    color?: Function | string | undefined
  }
  emphasis?: {
    focus?: string | undefined
    textStyle?: {
      textShadowBlur?: number | undefined
      textShadowColor?: string | undefined
    }
  }
}
