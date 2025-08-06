/*
 * @Author: LYM
 * @Date: 2023-11-23 14:42:52
 * @LastEditors: LYM
 * @LastEditTime: 2024-10-28 10:17:01
 * @Description: Please set Description
 */
import { SM4Util } from '@/utils/sm4'

const sm4 = new (SM4Util as any)()

/* const key = '39323236313335316463333433333034' // stringToHex('92261351dc343304')
const iv = '364a7069786535586c374a72494a3435' // stringToHex('6Jpixe5Xl7JrIJ45')
const mode = 'cbc' // 加密，cbc 模式 */

export const stringToHex = (str: string) => {
  if (typeof str !== 'string') return
  return str
    .split('')
    .map((item, index) => str.charCodeAt(index).toString(16))
    .join('')
}

// 加密
export const encrypt = (msg: string) => {
  // return sm4.encrypt(msg, key, { mode, iv })
  return encodeURIComponent(sm4.encryptData_CBC(decodeURIComponent(msg)))
}

// 非URL加密
export const encryptNoUseUrl = (msg: string) => {
  return sm4.encryptData_CBC(msg)
}

// 解密
export const decrypt = (msg: string) => {
  return sm4.decryptData_CBC(decodeURIComponent(msg))
}
