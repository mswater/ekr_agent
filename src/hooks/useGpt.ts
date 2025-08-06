/*
 * @Author: LYM
 * @Date: 2024-03-28 16:20:05
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2024-12-11 14:18:06
 * @Description: 问答hook
 */
import { useCommonStore } from '@/stores/common'
import { fetchEventSource } from '@microsoft/fetch-event-source'

class RetriableError extends Error {}
class FatalError extends Error {}

const EventStreamContentType = 'text/event-stream'

type RequestMode = 'cors' | 'navigate' | 'no-cors' | 'same-origin'
/**
 * 发起 fetch 请求，获取 EventSource 事件流
 *
 * @param params 请求参数
 * @param url 请求地址，默认为 `import.meta.env.VITE_EVENT_SOURCE_URL`
 * @param data 请求数据
 * @param callData 调用回调函数，用于处理请求返回的数据
 * @param header 请求头信息
 * @param mode 请求模式，默认为 'no-cors'
 * @returns 无返回值
 * @throws 当发生致命错误时，抛出 FatalError 异常
 * @throws 当发生可重试错误时，抛出 RetriableError 异常
 */
export const fetchEventGpt = (params: {
  url?: string
  data: any
  callData: (arg0: any) => void
  headers?: any
  mode?: RequestMode
}) => {
  const { url, data, callData, headers, mode } = params ?? {}
  const ctrl = new AbortController()
  fetchEventSource(url ?? import.meta.env.VITE_EVENT_SOURCE_URL, {
    method: 'POST',
    mode: mode ?? 'no-cors',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify(data),
    signal: ctrl.signal,
    openWhenHidden: true,
    async onopen(response: any) {
      // 成功连接时回调
      if (
        response.ok &&
        response.headers.get('content-type').replace(/\s+/g, '').includes(EventStreamContentType)
      ) {
        return // everything's good
      } else if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        // client-side errors are usually non-retriable:
        throw new FatalError()
      } else {
        throw new RetriableError()
      }
    },
    onmessage(msg: { data: any; event: string }) {
      // 服务器返回消息回调 返回{ data,event,id,retry } ，data即服务器返回数据
      // if the server emits an error message, throw an exception
      // so it gets handled by the onerror callback below:
      if (msg.event === 'FatalError') {
        throw new FatalError(msg.data)
      }

      if (msg.event == '') {
        // 进行连接正常的操作
        const commonStore = useCommonStore()
        // 停止回答
        commonStore.stopAi && ctrl.abort()

        try {
          const data = JSON.parse(msg.data) ?? {}
          const { code, finish } = data ?? {}

          callData(data)

          if (code * 1 === 200 && finish) {
            ctrl.abort()
          }

          if (code * 1 === 201 && finish) {
            ctrl.abort()
          }
        } catch (err) {
          console.log(err)
          ctrl.abort()
          throw err
        }
      }

      if (msg.event === 'close') {
        ctrl.abort()
      }
    },
    onclose() {
      // 正常结束的回调
      ctrl?.abort()
      throw new RetriableError()
    },
    onerror(err: any) {
      // 连接出现异常回调
      // 必须抛出错误才会停止
      ctrl?.abort()
      if (err instanceof FatalError || err instanceof RetriableError) {
        throw err // rethrow to stop the operation
      } else {
        // do nothing to automatically retry. You can also
        // return a specific retry interval here.
      }
    },
  })
}
