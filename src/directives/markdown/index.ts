/*
 * @Author: LYM
 * @Date: 2024-12-31 10:39:44
 * @LastEditors: LYM
 * @LastEditTime: 2025-05-14 16:04:53
 * @Description: markdown指令渲染插件
 */
import MarkDownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'github-markdown-css/github-markdown-light.css'
import 'highlight.js/styles/github-dark.css'
import markdownItMultimdTable from 'markdown-it-multimd-table'

const renderMarkdown = (el: any, bind: any) => {
  const { value } = bind

  // 处理缓存情况，避免重复渲染
  if (!value) return
  const md = new MarkDownIt({
    linkify: true, // 将类似 URL 的文本自动转换为链接。
    typographer: true, // 启用一些语言中立的替换 + 引号美化
    breaks: true, // 转换段落里的 '\n' 到 <br>。
    html: true, // 在源码中启用 HTML 标签
  })

  // 使用markdown-it-multimd-table插件来增强表格功能
  md.use(markdownItMultimdTable, {
    multiline: true, // 启用多行单元格支持
    rowspan: true, // 启用行合并支持
    colspan: true, // 启用列合并支持
    headerless: true, // 是否允许无表头的表格
    multibody: true, // 启用多个表格体支持
    aotolabel: true, // 自动为表格添加label属性
  })

  md.set({
    highlight: (str: string, lang: string) => {
      let highlighted = str // 默认为原始字符串

      if ((lang && hljs.getLanguage(lang)) || lang === 'vue') {
        try {
          highlighted = hljs.highlight(str, { language: lang === 'vue' ? 'html' : lang }).value
        } catch (__) {
          // 忽略错误，使用原始字符串
          highlighted = md.utils.escapeHtml(str)
        }
      } else {
        highlighted = md.utils.escapeHtml(str)
      }

      highlighted = `<div class="code-block" ${lang}>${highlighted}</div>`

      return `${highlighted}`
    },
  })

  const mdTxt = md.render(value)

  // github-markdown-css主题的类名
  el.classList.add('markdown-content')
  el.innerHTML = mdTxt
}

const vRenderMarkdown = {
  mounted(el: any, bind: any) {
    renderMarkdown(el, bind)
  },
  updated(el: any, bind: any) {
    renderMarkdown(el, bind)
  },
}

// 如果要在全局中使用，就在main.js中引入并注册
export default vRenderMarkdown
