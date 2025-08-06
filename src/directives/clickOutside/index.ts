/*
 * @Author: LYM
 * @Date: 2025-03-24 16:59:13
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-24 17:00:17
 * @Description: 点击外部事件
 */
/***
 * 点击外部事件
 * @example
 */

import type { ComponentPublicInstance, DirectiveBinding, ObjectDirective } from 'vue'

type DocumentHandler = <T extends MouseEvent>(mouseup: T, mousedown: T) => void
type FlushList = Map<
  HTMLElement,
  {
    documentHandler: DocumentHandler
    bindingFn: (...args: unknown[]) => unknown
  }
>
type Nullable<T> = T | null

const nodeList: FlushList = new Map()
let startClick: MouseEvent

function on(
  element: Element | HTMLElement | Document | Window,
  event: string,
  handler: EventListenerOrEventListenerObject
): void {
  if (element && event && handler) {
    element.addEventListener(event, handler, false)
  }
}
function createDocumentHandler(el: HTMLElement, binding: DirectiveBinding): DocumentHandler {
  let excludes: (HTMLElement | string)[] = []
  if (Array.isArray(binding.arg)) {
    excludes = binding.arg
  } else if (binding.arg) {
    excludes.push(binding.arg)
  }

  // 转换ID为DOM元素
  const elementsFromIds = excludes
    .filter(item => typeof item === 'string')
    .map(id => document.getElementById(id))
    .filter(Boolean) as HTMLElement[]

  // 合并元素和转换后的ID元素
  const allExcludes = [
    ...excludes.filter(item => item instanceof HTMLElement),
    ...elementsFromIds,
  ] as HTMLElement[]
  return function (mouseup, mousedown) {
    const popperRef = (
      binding.instance as ComponentPublicInstance<{
        popperRef: Nullable<HTMLElement>
      }>
    ).popperRef
    const mouseUpTarget = mouseup.target as Node
    const mouseDownTarget = mousedown.target as Node
    const isBound = !binding || !binding.instance
    const isTargetExists = !mouseUpTarget || !mouseDownTarget
    const isContainedByEl = el.contains(mouseUpTarget) || el.contains(mouseDownTarget)
    const isSelf = el === mouseUpTarget

    const isTargetExcluded =
      (allExcludes.length && allExcludes.some(item => item?.contains(mouseUpTarget))) ||
      (allExcludes.length && allExcludes.includes(mouseDownTarget as HTMLElement)) ||
      elementsFromIds.some(el => el?.contains(mouseUpTarget))
    const isContainedByPopper =
      popperRef && (popperRef.contains(mouseUpTarget) || popperRef.contains(mouseDownTarget))
    if (
      isBound ||
      isTargetExists ||
      isContainedByEl ||
      isSelf ||
      isTargetExcluded ||
      isContainedByPopper
    ) {
      return
    }
    binding.value()
  }
}

// 监听鼠标事件
on(document, 'mousedown', (e: Event) => (startClick = e as MouseEvent))
on(document, 'mouseup', (e: Event) => {
  for (const { documentHandler } of nodeList.values()) {
    documentHandler(e as MouseEvent, startClick)
  }
})

const vClickOutside: ObjectDirective = {
  beforeMount(el, binding) {
    nodeList.set(el, {
      documentHandler: createDocumentHandler(el, binding),
      bindingFn: binding.value,
    })
  },
  updated(el, binding) {
    nodeList.set(el, {
      documentHandler: createDocumentHandler(el, binding),
      bindingFn: binding.value,
    })
  },
  unmounted(el) {
    nodeList.delete(el)
  },
}
export default vClickOutside
