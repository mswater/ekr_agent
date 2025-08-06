/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2024-05-07 14:06:28
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-11-20 17:26:38
 */

import { uuid } from '@/utils'
import { scaleLinear } from 'd3-scale'
import Mark from 'mark.js'

const options: any = {
  element: 'mark',
  className: 'highlight',
  exclude: [],
  separateWordSearch: true,
  accuracy: 'partially',
  diacritics: true,
  synonyms: {},
  iframes: false,
  iframesTimeout: 5000,
  acrossElements: true, // 是否跨元素搜索匹配项
  caseSensitive: false,
  ignoreJoiners: false,
  ignorePunctuation: [],
  wildcards: 'disabled',
  each: function () {
    // node is the marked DOM element
  },
  // filter: function (textNode: any, foundTerm: any, totalCounter: any, counter: any) {
  filter: function () {
    // textNode is the text node which contains the found term
    // foundTerm is the found search term
    // totalCounter is a counter indicating the total number of all marks
    //              at the time of the function call
    // counter is a counter indicating the number of marks for the found term
    return true // must return either true or false
  },
  noMatch: function () {
    // term is the not found term
  },
  done: function () {
    // counter is a counter indicating the total number of all marks
  },
  debug: false,
  log: window.console,
}

let markInstance: any

let idSuffix: string = ''

/* const observerMap = new WeakMap()

function initObserver(el: any, callback: Function) {
  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      if (
        mutation.type === 'childList' ||
        mutation.type === 'attributes' ||
        mutation.type === 'characterData'
      ) {
        console.log(el)
        //存在回调函数
        // callback()
      }
    })
  })

  observer.observe(el, {
    childList: true,
    subtree: true,
    characterData: true,
  })

  observerMap.set(el, observer)
} */

const vHighlight = {
  // 初始化
  mounted(el: HTMLElement) {
    markInstance = new Mark(el)
    markInstance.unmark(options)
    /* const callback = () => {
      updateOperation(el, binding.value)
    }
    initObserver(el, callback) */
  },
  // 更新
  updated(el: HTMLElement, binding: any) {
    const { value } = binding
    /* if (value.autoHighlight) {
      updateOperation(el, binding.value)
    } else {
      markInstance.unmark(options)
    } */
    /* const observer = observerMap.get(el)
    if (observer) {
      observer.disconnect()
    }
    const callback = () => {
      updateOperation(el, binding.value)
    }
    initObserver(el, callback) */

    if (value.autoHighlight) {
      updateOperation(el, binding.value)
    } else {
      markInstance.unmark(options)
    }
  },
  /* onUnmounted(el: HTMLElement) {
    const observer = observerMap.get(el)
    if (observer) {
      observer.disconnect()
      observerMap.delete(el)
    }
  }, */
}

// 高亮更新
const updateOperation = (el: HTMLElement, bindingValue: any) => {
  let minimap: any = null
  idSuffix = uuid()
  markInstance = new Mark(el)
  // 获取指令的参数
  if (!bindingValue) return
  const value = bindingValue
  if (value.showMinimap) {
    el.style.position = 'relative'
    // 判断el是否有class为minimap的子元素
    minimap = el.querySelector('.minimap')
    if (!minimap) {
      minimap = document.createElement('div')
      minimap.setAttribute('class', 'minimap')
      minimap.style.position = 'absolute'
      minimap.style.top = '0'
      minimap.style.right = '0'
      minimap.style.bottom = '0'
      minimap.style.width = '30px'
      el.appendChild(minimap)
    } else {
      minimap.innerHTML = ''
    }
  }
  markInstance.unmark(options)

  let rect = { top: 0, bottom: 0 }
  if (value.scrollbarRef) {
    rect = value.scrollbarRef.scrollbarInstRef.contentRef.getBoundingClientRect()
  }
  const domain: [number, number] = [rect.top, rect.bottom]
  const range: [number, number] = [0, minimap && minimap.clientHeight]

  const docFragment = document.createDocumentFragment()

  // 设置高亮
  value.highlight.data
    .filter((item: any) => item.keyword)
    .forEach((item: any, index: number) => {
      /* let reg = new RegExp(`${item.keyword}`, 'gi')
      if (item.exclude) {
        reg = new RegExp(`(?!${item.exclude})${item.keyword}`, 'gi')
      } */
      const reg = generateRegExp(item.keyword, item.exclude)
      let i = 0
      markInstance.markRegExp(reg, {
        ...options,
        each: (node: any) => {
          node.style.backgroundColor = item.color

          i++
          const id = node.innerText + '-' + index + '-' + i + '-' + idSuffix
          node.setAttribute('id', id)
          // node is the marked DOM element
          const top = node.getBoundingClientRect().top
          addElement({ id, top, backgroundColor: item.color, domain, range, minimap, docFragment })
          if (i > 0) {
            el.style.paddingRight = minimap?.style?.width
          }
        },
      })
    })

  if (minimap) {
    minimap.appendChild(docFragment)
  }

  // 更新位置
  updatePosition(el)
}

const sizeLinear = (val: number, domain: [number, number], range = [5, 50]) => {
  const linear = scaleLinear().domain(domain).range(range)
  return linear(val)
}

// 添加minimap项
function addElement(data: {
  id: string
  top: number
  backgroundColor: string
  domain: [number, number]
  range: [number, number]
  minimap: any
  docFragment: DocumentFragment
}) {
  const element = document.createElement('a')
  element.setAttribute('href', `#${data.id}`)
  element.setAttribute('title', `${data.id}`)
  element.setAttribute('class', `affix-item`)
  element.setAttribute(
    'style',
    `
      background-color: ${data.backgroundColor};
      display: block;
      height: 4px;
      position: absolute;
      width: 100%;
      transition: all 0.3s;
      border: 1px solid #f8f8f8;
      border-bottom: none;
      border-right: none;
      box-sizing: border-box;
    `
  )
  element.style.top = Math.floor(sizeLinear(data.top, data.domain, data.range)) + 'px'
  if (!data.minimap) return
  data.docFragment.appendChild(element)

  element.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.getElementById(data.id)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth' })
    target.style.border = '1px solid black'
    target.style.fontWeight = '600'
    setTimeout(() => {
      target.style.border = 'none'
      target.style.fontWeight = '400'
    }, 1000)
  })
}

const updatePosition = (el: any) => {
  setTimeout(() => {
    const affixItems = el.querySelectorAll('.affix-item')
    const topGroups: any = {}
    const containerWidth: any = el.querySelector('.minimap')?.clientWidth

    // Group the elements by their top value
    affixItems.forEach((item: any) => {
      const top = parseFloat(item?.style?.top)
      if (!topGroups[top]) {
        topGroups[top] = []
      }
      topGroups[top].push(item)
    })

    // Set the width and left position for each group
    for (const top in topGroups) {
      const items = topGroups[top]
      const itemWidth = containerWidth / items.length
      const baseTop = parseFloat(top)

      items.forEach((item: any, index: number) => {
        item.style.width = `${itemWidth}px`
        item.style.left = `${itemWidth * index}px`
        item.style.top = `${baseTop}px`
      })
    }

    // Sort elements by their top value
    const tempAffixITems = Array.from(affixItems).sort(
      (a: any, b: any) => parseFloat(a.style.top) - parseFloat(b.style.top)
    )

    // Set positions
    for (let i = 0; i < tempAffixITems.length; i++) {
      const item: any = tempAffixITems[i]
      // const itemWidth = containerWidth / tempAffixITems.length

      // item.style.width = `${itemWidth}px`
      // item.style.left = `${itemWidth * i}px`

      // Adjust top to prevent overlap
      if (i > 0) {
        const prevItem: any = tempAffixITems[i - 1]
        const prevTop = parseFloat(prevItem.style.top)
        const curTop = parseFloat(item.style.top)
        if (curTop - prevTop < 4 && curTop - prevTop > 0) {
          item.style.top = `${prevTop + 4}px`
        }
        if (curTop - prevTop < 0) {
          item.style.top = `${prevTop}px`
        }
        item.style.zIndex = 100
      }
    }
  })
}

// 生成正则表达式
const generateRegExp = (keyword: string, exclude: string) => {
  const pattern = new RegExp(`(.*?)${keyword}(.*)`, 'i')
  const match = exclude.match(pattern)

  if (match) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, before, after] = match
    const beforePattern = before ? `(?<!${before})` : ''
    const afterPattern = after ? `(?!${after})` : ''

    return new RegExp(`${beforePattern}${keyword}${afterPattern}`, 'g')
  }

  return new RegExp(`${keyword}`, 'g')
}
export default vHighlight
