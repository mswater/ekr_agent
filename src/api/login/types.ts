export interface ILoginParams {
  username: string
  password: string
  _csrf?: string
  md5: string
  time: string
  code: string
}

export interface ICnkiLoginParams {
  username: string
  password: string
  _csrf?: string
}

export interface ICaptcha {
  v: Date
}

export interface IUserInfo {
  subSys: string
}

export interface ILoginApi {
  login: (params: ILoginParams) => Promise<any>
  logout: () => Promise<any>
  getUserInfo: (params: IUserInfo) => Promise<any>
  getCaptcha: (params: ICaptcha) => Promise<any>
  getCsrfToken: () => Promise<any>
}
