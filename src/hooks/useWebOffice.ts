/*
 * @Author: LYM
 * @Date: 2023-08-04 09:48:20
 * @LastEditors: LYM
 * @LastEditTime: 2023-10-11 08:43:00
 * @Description: WebOffice hook
 */

export interface IWaterMarksOptions {
  index?: number
  text?: string
  fontName?: string
  fontSize?: number
  fontColor?: string
  transparency?: number
  gradient?: boolean
  applyTo?: number
}

export interface IAddContentOptions {
  start: number
  end: number
  textArray: string[]
}

export interface IAddPicOptions {
  start: number
  end: number
  fileName: string
  linkToFile?: boolean
  saveWithDocument?: boolean
}

export interface IInitWebOfficeSDK {
  officeType?: string
  appId?: string
  fileId: string
  token?: string
  mount?: string | HTMLElement
  commonOptions?: any
  wordOptions?: any
}

export interface ICommandBarItem {
  cmbId: string
  visible?: boolean
  enable?: boolean
}

let g_instance: any

export const initWebOfficeSDK = async (
  options?: IInitWebOfficeSDK,
  commandBarIds?: ICommandBarItem[]
) => {
  const { officeType, mount, appId } = options ?? {}

  const initOptions = {
    appId: appId ?? import.meta.env.VITE_APP_ID,
    officeType: officeType ?? 'w',
    token: 'sa',
    mount: mount ?? document.body,
    ...options,
  }

  const instance = window.$WebOfficeSDK.init(initOptions)
  g_instance = instance

  await instance.ready()

  // 显示隐藏历史记录、协作记录等
  commandBarIds?.forEach((item: ICommandBarItem) => {
    instance.setCommandBars([
      // 可以配置多个组件
      {
        cmbId: item.cmbId,
        attributes: {
          visible: item.visible ?? true, // 显示隐藏组件
          enable: item.enable ?? true, // 禁用组件， 组件显示但不响应点击事件
        },
      },
    ])
  })

  // 设置
  const app = instance.Application as any

  return { app, instance }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const useWebOffice = (app: any, instance?: any) => {
  // 设置为只读
  const setReadOnly = async (ReadOnly?: boolean) => {
    await app.ActiveDocument.SetReadOnly({
      Value: ReadOnly ?? false,
    })
  }

  // 获取光标位置
  const getCursorPosition = async () => {
    const range = await app.ActiveDocument.ActiveWindow.Selection.Range
    return {
      start: await range.Start,
      end: await range.End,
    }
  }

  // 控制目录显示与否
  const setShoeDocumentMap = (showDocumentMap: boolean) => {
    app.ActiveDocument.ActiveWindow.DocumentMap = showDocumentMap || false
  }

  // 插入文字水印
  const setWaterMarks = async (options?: IWaterMarksOptions) => {
    const { index, text, fontName, fontSize, fontColor, transparency, gradient, applyTo } =
      options ?? {}
    // 水印对象
    const waterMarks = await app.ActiveDocument.Sections.Item(index ?? 1).WaterMarks
    // 插入文字水印
    await waterMarks.AddTextWaterMark({
      Text: text ?? '科技企业', // Text：水印文本
      FontName: fontName ?? '宋体', // FontName：水印字体类型
      FontSize: fontSize ?? 40, // FontSize：水印字体大小
      FontColor: fontColor ?? '#171717', // FontColor：水印字体颜色
      Transparency: transparency ?? 0.3, // Transparency：透明度
      Gradient: gradient ?? true, // Gradient：倾斜度
      ApplyTo: applyTo ?? 1, // ApplyTo：插入位置
    })
  }

  // 添加内容
  const addContent = async (options: IAddContentOptions) => {
    const { textArray, start, end } = options || {}
    const HTML = generateTextString(textArray)
    await app.ActiveDocument.Range(start, end).PasteHtml({
      HTML,
    })
  }

  /**
   * 生成文本HTML字符串
   * @param data 文本数据（字符串数组）
   *
   * @return 文本HTML字符串
   */
  const generateTextString = (data: any[]) => {
    if (!Array.isArray(data)) throw TypeError('文本数据不合法')

    return data.map(item => `<p>${item}</p>`).join('')
  }

  // 插入非嵌入式图片
  const addInlineShapesPic = async (options: IAddPicOptions) => {
    // 获取图形对象
    const shapes = await app.ActiveDocument.InlineShapes
    const { fileName, start, end, linkToFile, saveWithDocument } = options || {}
    await shapes.AddPicture({
      FileName: fileName,
      LinkToFile: linkToFile ?? true, // 为 true 表示要将图片链接到创建它的文件，false 使图片文件的独立副本。默认值为 false
      SaveWithDocument: saveWithDocument ?? true, // 为 true 要随文档一起保存的链接的图片。默认值为 false
      Range: {
        start,
        end,
      },
    })
  }

  // 保存文件的改动
  const saveFile = async () => {
    await app.ActiveDocument.Save()
  }

  // 轻文档：获取全文内容
  const getWpsOContent = async () => {
    const editor = await app.ActiveOutline?.Editor
    const doc = await editor?.Document
    // 获取文档内容
    const content = await doc?.GetContent()
    return content
  }

  // 获取全文内容
  const geWpsWContent = async () => {
    // 返回一个 Range 对象
    const range = await app.ActiveDocument.Content

    // 获取 range 内文本内容信息
    const content = await range.Text

    return content
  }

  // 保存文档
  const saveDoc = async () => {
    const result = await g_instance.save()
    console.log(result)
  }

  return {
    app,
    getCursorPosition,
    setReadOnly,
    setShoeDocumentMap,
    setWaterMarks,
    addContent,
    addInlineShapesPic,
    saveFile,
    getWpsOContent,
    geWpsWContent,
    saveDoc,
  }
}
