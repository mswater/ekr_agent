/*
 * @Description: 类型
 * @Author:  Chen Fengtao
 * @Date: 2023-03-23 17:44:32
 * @LastEditors: LYM
 * @LastEditTime: 2025-03-26 16:42:12
 */
export interface IStoreLogin {
  token: string
  name: string | null
  userCode: string | null
  avatar: string
  roles: Array<any>
  csrfToken: string
  menuRights: Array<any> // 菜单权限
  originMenuRights: Array<any>
  functionalRights: Array<any> // 功能权限
  captchaImg: string // 验证码
  md5: string
  time: string
  isLogin: boolean
  showLoginDialog: boolean
  unitName: string

  userInfo: {
    [prop: string]: any
  } | null
  userType: any
  isLockUser: boolean
  rightCodeList: string[] | null
  rightList: string[] | null
  rightNameList: string[] | null
  isKcPermission: boolean
}
