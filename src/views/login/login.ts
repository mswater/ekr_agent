import { validUsername, validPassword } from '@/utils/validate'

export const validateUsername = (rule: any, value: any, callback: any) => {
  if (!validUsername(value)) {
    callback(new Error('用户名包含数字、字母、下划线，数字字母必须同时存在'))
  } else {
    callback()
  }
}

export const validatePassword = (rule: any, value: any, callback: any) => {
  if (!validPassword(value)) {
    callback(new Error('包含字母数字下划线，字母开头长度6-18位'))
  } else {
    callback()
  }
}
