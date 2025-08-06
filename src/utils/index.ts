/*
 * @Description: 常用工具方法
 * @Author: Chen Fengtao
 * @Date: 2023-03-15 10:28:49
 * @LastEditors: LYM
 * @LastEditTime: 2025-07-02 15:31:50
 */
import { gMessageSuccess, gMessageWarning } from '@/plugins/naiveMessage'
import { scaleLinear } from 'd3-scale'
import useClipboard from 'vue-clipboard3'

/**
 * 千分位加逗号
 * @param num 要格式化的数字
 * @returns
 */
export const numberFormatByCommas = (num: number) => {
  return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
}

/**
 * 处理过万的数字
 * @param num 要格式化的数字
 * @returns
 */
export const numberFormatToTenThousand = (num: number) => {
  if (num >= 10000) {
    return Number((num / 10000).toFixed(1))
  }
  return num
}

/**
 * 处理数字
 * @param num 要格式化的数字
 * @returns
 */
export const numberFormatToTen = (num: number) => {
  if (num / 100000000 >= 1) {
    return (num / 100000000).toFixed(2) + 'B'
  } else if (num / 1000000 >= 1) {
    return (num / 1000000).toFixed(2) + 'M'
  } else if (num / 1000 >= 1) {
    return (num / 1000).toFixed(2) + 'K'
  } else {
    return num
  }
}

//可以将数字转换成中文大写的表示
export const toChinesNum = (num: number) => {
  const units = ['', '十', '百', '千', '万', '十万', '百万', '千万', '亿']
  const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九']

  const result = String(num).replace(/./g, function (digit, index, array) {
    return digits[Number(digit)] + units[array.length - index - 1]
  })

  return result
}

/**
 * 将数字转换为中文表示
 *
 * @param num 需要转换的数字
 * @returns 数字的中文表示或数字字符串（如果数字不在映射范围内）
 */
export const numberToChinese = (num: number): string => {
  // 定义中文数字
  const chineseNumbers = {
    1: '一',
    2: '二',
    3: '三',
    4: '四',
    5: '五',
    6: '六',
    7: '七',
    8: '八',
    9: '九',
    10: '十',
  }

  // 如果数字大于10且小于等于99
  if (num > 10 && num <= 99) {
    // 获取十位和个位
    const ten = Math.floor(num / 10)
    const unit = num % 10
    return (
      (ten > 1 ? chineseNumbers[ten as keyof typeof chineseNumbers] : '') +
      '十' +
      (unit > 0 ? chineseNumbers[unit as keyof typeof chineseNumbers] : '')
    )
  }
  return chineseNumbers[num as keyof typeof chineseNumbers] || num.toString()
}

/**
 * 获取指定长度时间
 * @param value 时间字符串
 * @param start
 * @param end
 * @returns
 */
export const getTimeStr = (value: string, start?: number, end?: number) => {
  if (value) {
    if ((start === 0 || start) && end) {
      return value.substring(start, end)
    }
    return value.substring(0, 10)
  }
  return ''
}

/**
 * 获取字符长度
 * @param str 字符串
 * @returns
 */
export const getStrLength = (str: string) => {
  return str.replace(/[\u0391-\uFFE5]/g, 'aa').length // 先把中文替换成两个字节的英文，在计算长度
}

// 存储Storage
export const setStorage = (key: string, value: string) => {
  localStorage.setItem(key, value)
}

// 获取Storage
export const getStorage = (key: string) => {
  return localStorage.getItem(key)
}

// 删除Storage
export const removeStorage = (key: string) => {
  localStorage.removeItem(key)
}

// 获取cookie
export const getCookie = (name: string) => {
  let arr
  const reg = new RegExp('(^| )' + name + '=([^;]*)(;|$)')
  if ((arr = document.cookie.match(reg))) {
    return +unescape(arr[2])
  }
  return null
}

// 移除所有
export const removeAll = () => {
  // localStorage.clear()
}

// 移除所有sessionStorage
export const removeAllSessionStorage = () => {
  sessionStorage.clear()
}

/**
 *
 * @param array 数组对象
 * @param attr 数组对象中属性key
 * @returns arr 返回新数组
 */
export const getArraySts = (array: Array<any>, attr: string) => {
  const arr =
    !!array &&
    array.map(item => {
      return item[attr]
    })
  return arr
}

// 动态获取图片
export const getAssetsFile = (url: string) => {
  return new URL(`/src/assets/images/${url}`, import.meta.url).href
}

/**
 * 去除字符串中的html标签
 * @param str 包含html标签的字符串
 * @param value 用于替换html标签的值，默认为空字符串
 * @returns
 */
export const removeHtmlTag = (str: string, value: string = '') => {
  return str.replace(/<\/?.+?>/gi, value)
}

/**
 * 并发执行limit次，始终保持limit次调用
 * @param paramList {array} 参数列表
 * @param handler {Function} 回调函数
 * @param limit {number} 限制并发数量
 */
export const limitLoad = (paramList: any[], handler: Function, limit: number) => {
  const sequence = [...paramList]
  let promises: Promise<any>[] = []
  const loadingStatus: boolean[] = new Array(paramList.length).fill(false) // Initialize loading status array

  // 更新loading状态
  const updateLoadingStatus = (index: number, status: boolean) => {
    loadingStatus[index] = status
  }

  // 获取loading状态
  const getLoadingStatus = (index: number) => {
    return loadingStatus[index]
  }

  promises = sequence.splice(0, limit).map((url, index) => {
    updateLoadingStatus(index, true)
    return handler(url).then(() => {
      updateLoadingStatus(index, false)
      return index
    })
  })

  let p = Promise.race(promises)
  for (let i = 0, len = sequence.length; i < len; i++) {
    p = p.then(res => {
      updateLoadingStatus(res, false)
      const newIndex = res + i + 1
      updateLoadingStatus(newIndex, true)
      promises[res] = handler(sequence[i]).then(() => {
        updateLoadingStatus(newIndex, false)
        return res
      })
      return Promise.race(promises)
    })
  }

  return {
    updateLoadingStatus,
    getLoadingStatus,
  }
}

// 是否为火狐浏览器
export const isFirefox = () => {
  const ua = navigator.userAgent.toLowerCase()
  const temp = ua.match(/firefox\/([\d.]+)/)
  return temp && temp[1]
}

/**
 * @name: handleCopy
 * @param text
 * @return
 * @description:复制
 */
export const handleCopy = async (text: string) => {
  const { toClipboard } = useClipboard()
  try {
    await toClipboard(text)
    gMessageSuccess({
      content: '已复制',
    })
  } catch (e) {
    gMessageWarning({
      content: '您的浏览器不支持Clipboard API',
    })
  }
}

// a链接下载
export const download = (href: string, name?: string) => {
  const downloadElement = document.createElement('a')
  //创建下载的链接
  downloadElement.href = href
  if (name) {
    // 下载文件名
    downloadElement.download = name
  }
  document.body.appendChild(downloadElement)
  downloadElement.click() //点击下载
  document.body.removeChild(downloadElement)
}

// 转义
export const encode = (keyword: string) => {
  // eslint-disable-next-line no-useless-escape
  const reg = /[\[\(\$\^\.\]\*\\\?\+\{\}\\|\)]/gi
  return keyword.replace(reg, key => `\\${key}`)
}

// 生成uuid
export const uuid = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

// 精确获取元素offsetTop
export const getOffsetTop = (element: any) => {
  let actualTop = element.offsetTop
  let current = element.offsetParent
  while (current !== null) {
    actualTop += current.offsetTop
    current = current.offsetParent
  }
  return actualTop
}

/**
 * 线性比例尺
 * @param val 当前值
 * @param domain [min, max] 数据的最大值和最小值
 * @param range  [min, max] 映射的最大值最小值
 * @returns
 */
export const sizeLinear = (
  val: number,
  domain: [number, number],
  range: [number, number] = [5, 50]
) => {
  const linear = scaleLinear().domain(domain).range(range)
  return linear(val)
}

// 获取地址传参
export const getQuery = (queryStr?: string) => {
  const str = queryStr ?? decodeURIComponent(window.location.search.substring(1))
  const arr = str.split('&')
  const res = {} as any
  arr.forEach(item => {
    const num = item.indexOf('=')
    res[item.substring(0, num)] = decodeURIComponent(item.substring(num + 1))
  })
  return res
}

export const getQueryByName = (name: string, queryStr?: string) => {
  const res = getQuery(queryStr)
  return res[name] ?? ''
}

// 16进制色值转rgb色值
export const hexToRGB = (hex: string) => {
  console.log(hex)
  const sanitizeHex = hex.replace('#', '')
  const r = parseInt('0x' + sanitizeHex.substring(0, 2))
  const g = parseInt('0x' + sanitizeHex.substring(2, 4))
  const b = parseInt('0x' + sanitizeHex.substring(4, 6))
  return [r, g, b]
}

// 枚举类型转换为object
export const enumToObject = (enumType: any) => {
  const obj: any = {}
  for (const key in enumType) {
    if (isNaN(Number(key))) {
      obj[key] = enumType[key]
    }
  }
  return obj
}

// 按中英文逗号、中英文分号、回车、空格分隔切割字符串
export const splitStringToArrayByLetter = (str: string) => {
  const temp = (str && str.split(/[\n\s+；;]/g)) || []
  for (let i = 0; i < temp.length; i++) {
    if (temp[i] == '') {
      // 删除数组中空值
      temp.splice(i, 1)
      i--
    }
  }
  return temp ?? []
}

// 日期CST转化年月日格式
export const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day}`
}

// 根据光标位置插入字符
export const insertInputTxt = (elInput: any, insertTxt: string) => {
  const startPos = elInput.selectionStart
  const endPos = elInput.selectionEnd
  if (startPos === undefined || endPos === undefined) return
  const txt = elInput.value
  const result = txt.substring(0, startPos) + insertTxt + txt.substring(endPos)
  elInput.value = result

  elInput.selectionStart = startPos + insertTxt.length
  elInput.selectionEnd = startPos + insertTxt.length
  return elInput.value
}

// 判断字符串是否能转为json格式
export const isJsonString = (str: string) => {
  try {
    JSON.parse(str)
    return true
  } catch (e) {
    return false
  }
}

// 初始化重定向链接
export const initRedirectUrl = () => {
  const publicPath = import.meta.env.VITE_PUBLIC_PATH
  if (location.pathname.includes('/login')) {
    return location.href
  } else {
    return `${location.origin}${publicPath}login?redirect=${location.pathname.replace(
      publicPath,
      '/'
    )}${location.search}`
  }
}

/**
 * @description: 判断字符串是否包含html标签
 * @param {string} str
 * @return {*}
 */
export const checkContainsHtmlTag = (str: string) => {
  return /<\/?.+?>/gi.test(str)
}

// 判断是否是json
export const isJSON = function (str: string) {
  const flag = /^[\],:{}\s]*$/.test(
    str
      // eslint-disable-next-line no-useless-escape
      .replace(/\\["\\\/bfnrt]/g, '@')
      // eslint-disable-next-line no-useless-escape
      .replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, ']')
      .replace(/(?:^|:|,)(?:\s*\[)+/g, '')
  )
  return !!flag
}

export const htmlParse = (str: string) => {
  return str
    ? str.replace(/&((g|l|quo)t|amp|#39|nbsp);/g, m => {
        const match = {
          '&lt;': '<',
          '&amp;': '&',
          '&quot;': '"',
          '&gt;': '>',
          '&#39;': "'",
          '&nbsp;': ' ',
        }[m]
        return match ?? m
      })
    : ''
}

/**
 * svg保存为base64
 */
export const svgToBase64Safe = (svgElement: any) => {
  const serializer = new XMLSerializer()
  const svgString = serializer.serializeToString(svgElement)
  const base64 = btoa(unescape(encodeURIComponent(svgString)))
  return `data:image/svg+xml;base64,${base64}`
}
