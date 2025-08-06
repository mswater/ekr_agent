/*
 * @Description: 表单验证
 * @Author: Chen Fengtao
 * @Date: 2023-03-23 13:42:53
 * @LastEditors: LYM
 * @LastEditTime: 2024-10-26 13:50:19
 */

// 验证用户名 数字字母下划线，数字字母必须同时存在
export function validUsername(str: string) {
  // const reg = /^(?![^A-Za-z]+$)(?![^0-9]+$)[0-9A-Za-z]{4,15}$/
  const reg = /[A-Za-z]/
  return reg.test(str)
}

// 验证密码 字母开头长度6-18位，包含字母数字下划线
export function validPassword(str: string) {
  const reg = /^[A-Za-z]\w{5,18}$/
  return reg.test(str)
}

// 验证检索词 检索项不允许输入 \ < > 等字符
export function validSearchWord(str: string) {
  const reg = /[\\\\<\\>]/
  return reg.test(str)
}

// 验证手机号
export function validPhoneNumber(str: string) {
  const reg = /^[1][3-9][0-9]{9}$/
  return reg.test(str)
}
