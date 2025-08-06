/* eslint-disable no-useless-escape */
/*
 * @Author: LYM
 * @Date: 2024-01-12 14:37:46
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-05-08 10:11:36
 * @Description: 目录标准化
 */
import Catalog from '@/icons/Catalog.vue'
import { isArray, isBoolean } from 'lodash-es'

const romanObj = {
  III: 3,
  II: 2,
  IV: 4,
  IX: 9,
  XL: 40,
  XC: 90,
  CD: 400,
  CM: 900,
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
}
//标题级别最高9级
const NUMBERLIST = 'decimal' //数字 1 2 3 4
const UPPERCASELETTER = 'upper-alpha' //大写字母
const LOWERCASELETTER = 'lower-alpha' //小写字母
const UPPERCASEROMAN = 'upper-roman' //大写罗马数字
const LOWERCASEROMAN = 'lower-roman' //小写罗马数字

const UPPERROMANLIST = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LOWERROMANLIST = Object.keys(romanObj).map(item => item.toLowerCase())

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const listMap = {
  NUMBERLIST: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
  UPPERCASELETTER: [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ],
  UPPERROMANLIST: UPPERROMANLIST,
}

//是罗马数字，返回是大写罗马还是小写罗马，不是罗马数字返回false
export const getRomanType = (str: string) => {
  if (!Number.isNaN(Number(str))) return false
  let isRoman = false
  let romanType = ''
  if (str.at(0) == 'I' || str.at(0) == 'V' || str.at(0) == 'X') {
    isRoman = true
    romanType = UPPERCASEROMAN
  }
  if (str.at(0) == 'i' || str.at(0) == 'v' || str.at(0) == 'x') {
    isRoman = true
    romanType = LOWERCASEROMAN
  }
  return isRoman ? romanType : isRoman
}

//Unicode编码:小写字母a-z的code为97 - 122，大写字母A-Z的code为65 - 90
export const getLetterType = (str: string) => {
  if (!Number.isNaN(Number(str))) return false
  let isLetter = false
  let letterType = ''
  if (str.length == 1 && str.charCodeAt(0) >= 97 && str.charCodeAt(0) <= 122) {
    isLetter = true
    letterType = LOWERCASELETTER
  } else if (str.length == 1 && str.charCodeAt(0) >= 65 && str.charCodeAt(0) <= 90) {
    isLetter = true
    letterType = UPPERCASELETTER
  }
  return isLetter ? letterType : isLetter
}

//删除markdown多级标题符号
const deleMdInorderList = (str: string) => {
  str = str.replace(/^[-|+|*]/g, '').trim()
  return str
}

//删除markdown多级标题符号   无序列表符号   加粗下划线斜体符号
const deleMarkdown = (str: string) => {
  str = str.replace(/^#+/g, '').trim()
  str = str.replace(/[~+|*+|_+](.*?)[~+|*+|_+]/g, '$1')
  return str
}

// 目录类型
const getType = (num: any) => {
  //1.  1.1  1  1
  //1. 问题 || 1.1 问题 || 1.1问题 || 1.问题 || 一. || 一、|| （一） ||（1）|| 1、 || 1 - 1 问题 || I. || a. || A. || i.
  if (num.endsWith('.') || num.endsWith('、')) num = num.slice(0, num.length - 1)
  let listType
  const isLetter = getLetterType(num)
  const isRoman = getRomanType(num)
  if (!Number.isNaN(Number(num)) && Number.isInteger(Number(num))) {
    listType = NUMBERLIST //数字123
  } else if (!isBoolean(isRoman)) {
    listType = isRoman //大小写罗马数字
  } else if (!isBoolean(isLetter)) {
    listType = isLetter //大小写字母
  } else if (/^[\u4E00-\u9FA5]+$/g.test(num) && num.at(0) !== '第') {
    listType = 'chinese' //一
  } else if (/^\([\u4E00-\u9FA5]+\)$/g.test(num) && num.at(0) !== '第') {
    listType = 'chinese-parenthesis' //(一)
  } else if (/^[\u4E00-\u9FA5]+$/g.test(num) && num.at(0) === '第') {
    listType = `chinese-${num.at(-1)}` //第一
  } else if (/^\<\d+\>$/g.test(num)) {
    listType = 'decimal-angle-brackets' //<1>
  } else if (/^\d+\>$/g.test(num)) {
    listType = 'decimal-half-angle-brackets' // 1>
  } else if (/^\(\d+\)$/g.test(num)) {
    listType = 'decimal-parenthesis' // （1）
  } else if (/^\d+\)$/g.test(num)) {
    listType = 'decimal-half-parenthesis' //  1)
  } else if (/-\d+$/g.test(num)) {
    listType = `${num.split('-').length}级horizontalLine-decimal` //  1-1-1
  } else if (/\.\d+$/g.test(num)) {
    listType = `${num.split('.').length}级point-decimal` //   1.1.1
  } else if (num === '-') {
    listType = `markdown-无序-` //mdleixing :     - 目录名称
  } else if (num === '*') {
    listType = `markdown-无序*` //mdleixing :     * 目录名称
  } else if (num === '+') {
    listType = `markdown-无序+` //mdleixing :     + 目录名称
  }
  return listType
}

// 解析目录信息
export const getTitleNumber = (str: any) => {
  //优先按空格判断  返回空格分割的第一个，因为按点或-分割会少一级，
  //   1. 问题 || 1.1 问题 || 1.1问题 || 1.问题 || 一. || 一、|| （一） ||（1）|| 1、 || 1 - 1 问题 || I. || a. || A. || i.
  //最后得出的num格式如下，以上四种：   1.  1.1  1  1  ，所以优先用空格分割
  let num = ''
  const chNum = '一二三四五六七八九十'

  if (str.split(' ').length > 1) {
    num = str.split(' ')[0] //1 目录
  } else if (str.split('.').length > 1) {
    num = str
      .split('.')
      .splice(0, str.split('.').length - 1)
      .join('.') //1.1.1
  } else if (str.split('-').length > 1 && str.at(0) !== '-') {
    num = str
      .split('-')
      .splice(0, str.split('-').length - 1)
      .join('-') //1-1-2
  } else if (str.split('、').length > 1 && (chNum.includes(str.at(0)) || !isNaN(str.at(0)))) {
    num = str
      .split('、')
      .splice(0, str.split('、').length - 1)
      .join('、') //一、  1、
  } else if (str.split('：').length > 1 && str.split('：')[1].length) {
    num = str
      .split('：')
      .splice(0, str.split('：').length - 1)
      .join('：') //  标题：内容
  } else if (/^\([\u4E00-\u9FA5]+\)/g.test(str)) {
    num = str.match(/^(\([\u4E00-\u9FA5]+\))/g)[0] //(十三) ----英文圆括号
  } else if (/^\(\d+\)/g.test(str)) {
    num = str.match(/^(\(\d+\))/g)[0] //(3)
  } else if (/^\d+\)/g.test(str)) {
    num = str.match(/^(\d+\))/g)[0] //3)
  } else if (/^（[\u4E00-\u9FA5]+）/g.test(str)) {
    num = str.match(/^(（[\u4E00-\u9FA5]+）)/g)[0] //(三)--中文圆括号
  } else if (/^（\d+）/g.test(str)) {
    num = str.match(/^(（\d+）)/g)[0] //(3)
  } else if (/^\d+）/g.test(str)) {
    num = str.match(/^(\d+）)/g)[0] //3）
  } else if (/^\<\d+\>/g.test(str)) {
    num = str.match(/^(\<\d+\>)/g)[0] //<3>
  } else if (/^\d+\>/g.test(str)) {
    num = str.match(/^(\d+\>)/g)[0] //2>
  } else if (str.at(0) == '-') {
    num = str.at(0) //    - 大纲1，markdown有序列表和无序聊表会有空格。第一个空格判断中已包括
  }
  return num
}
// 获取序号level
export const getNumLevel = (num: any) => {
  const chNum = '一二三四五六七八九十'
  if (num.endsWith('.') || num.endsWith('、')) num = num.slice(0, num.length - 1)
  let numLevel = 0
  if (chNum.includes(num.at(0))) {
    numLevel = 1 //中文汉字
  } else if (num.split('.').length >= 2) {
    numLevel = num.split('.').length //1.1.1
  } else if (num.split('-').length >= 2) {
    numLevel = num.split('-').length //1-1-1
  }
  return numLevel
}
// 生成UID
const generateGuid = () => {
  const s = [] as any
  const hexDigits = '0123456789abcdef'
  for (let i = 0; i < 36; i++) {
    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
  }
  s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
  s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
  s[8] = s[13] = s[18] = s[23] = '-'
  return s.join('')
}

/**
 * 目录数组转换化为目录树结构
 * @param catalogs {Array} 格式化后的目录列表
 */
export const formatCatalogToTree = (catalogs: Array<any>, pNode?: any) => {
  const flatAry = pNode ? pNode.childList : []
  let firstType = 0
  const startIndex = 0
  const sameTypeIndex = []
  for (let i = 0; i <= catalogs.length - 1; i++) {
    const item1 = catalogs[i]
    if (i == startIndex) {
      firstType = item1.listType
      sameTypeIndex.push(i)
      continue
    }
    if (item1.listType == firstType) {
      sameTypeIndex.push(i)
    }
  }

  for (let j = 0; j <= sameTypeIndex.length - 1; j++) {
    const len = sameTypeIndex.length - 1
    let ary = []
    if (j == len) {
      ary = catalogs.slice(sameTypeIndex[j])
    } else {
      ary = catalogs.slice(sameTypeIndex[j], sameTypeIndex[j + 1])
    }
    ary[0].parentId = pNode ? pNode.id : ''
    ary[0].level = pNode ? pNode.level + 1 : ary[0].level
    if (ary.length == 1) {
      const { title, id, parentId, content, childList } = ary[0]
      flatAry.push({ title, id, parentId, content, childList })
    } else {
      flatAry.push(ary)
    }
  }

  flatAry.forEach((item: any) => {
    if (isArray(item)) {
      formatCatalogToTree(item.splice(1), item[0])
    }
  })

  //不能用flat扁平，会产生一个新数组
  if (pNode) {
    return pNode.childList
  } else {
    return flatAry.flat()
  }
}
export const getFrontIndex = (str: string) => {
  const chineseIndex = str.match(/^[\u4E00-\u9FA5]+/g) || []
  const numIndex = str.match(/^[0-9.]+/g) || []
  return chineseIndex[0] || numIndex[0] || ''
}
/**
 * 目录格式化
 * @param chapters {Array} 目录列表 按照目录顺序
 */
export const formatCatalogToArray = (chapters: Array<string>) => {
  const catalogs = []
  let lastcatalog = null as any
  for (let i = 0; i <= chapters.length - 1; i++) {
    let item1 = chapters[i] as any
    //前后描述性的话语 没有内容没有标题
    if (!item1.length) continue
    const paragraphs = item1.split('\n')

    if (paragraphs.length <= 1) {
      item1 = deleMarkdown(item1)

      const titleListNum = getTitleNumber(item1)

      if (!titleListNum) {
        if (lastcatalog) {
          lastcatalog.content.push(item1)
        }
        continue
      }
    }

    const breakFlag = false
    for (let h = 0; h <= paragraphs.length - 1; h++) {
      const item = deleMarkdown(paragraphs[h]),
        index = h
      //- 确定需求调研的目的和范围   或者   确定需求调研的目的和范围  都当做内容
      const paraTitleListNum = getTitleNumber(item)
      const frontIndex = getFrontIndex(item)
      if (!paraTitleListNum && index > 0) {
        lastcatalog && lastcatalog.content.push(item)
        continue
      }
      const id = generateGuid()
      const obj = {
        id,
        title: '',
        noNumTitle: '',
        inputStatus: '',
        numLevel: getNumLevel(frontIndex),
        content: [],
        parentId: '',
        level: 1,
        childList: [],
        listType: getType(paraTitleListNum),
      } as any
      if (item.includes(':') || item.includes('：')) {
        //2. 调研对象：明确需求调研的对象是谁，包括用户、产品团队、利益相关者等。
        const [title, ...content] = item.includes(':') ? item.split(':') : item.split('：')
        if (!paraTitleListNum && index > 0) {
          lastcatalog && lastcatalog.content.push(item.replace(/^-/g, '').trim())
          continue
        }

        obj.title = title
        const regex = new RegExp(`^${frontIndex}、`) // 替换‘一、’为空
        const regex2 = new RegExp(`^${frontIndex}`) // 替换1.1为空
        obj.noNumTitle = title.replace(regex, '').replace(regex2, '')
        obj.content = content.map((item1: any) => {
          item1 = deleMdInorderList(item1.trim())
          return item1
        })
      } else if (paraTitleListNum) {
        //2. 调研对象
        obj.title = item
        const regex = new RegExp(`^${frontIndex}、`) // 替换‘一、’为空
        const regex2 = new RegExp(`^${frontIndex}`) // 替换1.1为空
        obj.noNumTitle = item.replace(regex, '').replace(regex2, '')
      } else if (!paraTitleListNum) {
        continue
      }

      //开头的markdown无序符号和多级标题符号删除掉
      obj.title = deleMdInorderList(obj.title)
      lastcatalog = obj
      catalogs.push(obj)
    }
    if (breakFlag) break
  }
  return catalogs
}

/**
 * @description: 将二级大纲数组转为树形结构
 * @param {Array} catalogs
 * @return {*}
 */
export const formatOutlineCatalogToTree = (catalogs: Array<any>) => {
  const afterData = {
    title: '',
    chapterList: [] as any,
  }
  let childList = []
  for (let i = 0; i <= catalogs.length - 1; i++) {
    const item = catalogs[i]
    if ((i !== 0 && item.numLevel === 0) || item.numLevel > 2) {
      // 等于0和大于2的都不处理，除第一条外
      continue
    }
    if (i === 0) {
      if (item.title?.includes('大纲')) {
        afterData.title = `${item.content}`
      } else {
        afterData.chapterList.push(item)
      }
    }

    if (i >= 1 && i < catalogs.length - 1) {
      if (item.numLevel === 1) {
        childList.length > 0 &&
          (afterData.chapterList[afterData.chapterList.length - 1].childList = childList)
        afterData.chapterList.push(item)
        childList = []
      } else if (item.numLevel === 2) {
        childList.push(item)
      }
    }
    if (i === catalogs.length - 1) {
      if (item.numLevel === 1) {
        childList.length > 0 &&
          (afterData.chapterList[afterData.chapterList.length - 1].childList = childList)
        afterData.chapterList.push(item)
      } else {
        childList.push(item)
        afterData.chapterList[afterData.chapterList.length - 1].childList = childList
      }
    }
  }
  return afterData
}
