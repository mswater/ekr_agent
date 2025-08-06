/*
 * @Author: LYM
 * @Date: 2024-04-10 17:30:44
 * @LastEditors: LYM
 * @LastEditTime: 2024-04-10 19:13:28
 * @Description: MathJax
 */

window.MathJax = {
  tex: {
    inlineMath: [
      ['$', '$'],
      ['\\(', '\\)'],
    ], // 行内公式选择符
    displayMath: [
      ['$$', '$$'],
      ['\\[', '\\]'],
    ], // 段内公式选择符
  },
  startup: {
    ready() {
      window.MathJax.startup.defaultReady()
    },
  },
}
