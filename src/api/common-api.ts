/*
 * @Author: LYM
 * @Date: 2023-04-18 19:56:14
 * @LastEditors: LYM
 * @LastEditTime: 2025-07-02 16:01:46
 * @Description: 公共API
 */
import { download, uuid } from '@/utils'
import axios from 'axios'

const instance = axios.create()
instance.defaults.baseURL = '/'

const baseURL = import.meta.env.VITE_BASE_URL

// 下载pdf
export const downloadPdf = ({
  fileId,
  reportId,
  type,
}: {
  fileId?: string
  reportId?: string
  type?: string
}) => {
  download(`${baseURL}/patentApply/getPdfFile?fileid=${fileId}&reportId=${reportId}&type=${type}`)
}

// 下载Doc
export const downloadDoc = ({
  fileId,
  reportId,
  type,
}: {
  fileId?: string
  reportId?: string
  type?: string
}) => {
  download(`${baseURL}/patentApply/getFile?fileid=${fileId}&reportId=${reportId}&type=${type}`)
}

export const downloadFile = ({
  fileId,
  reportId = '',
  ext = 'docx',
  type = '',
  title = '',
}: {
  fileId?: string
  reportId?: string
  ext?: string
  type?: string
  title?: string
}) => {
  download(
    `${baseURL}/report/getFile?fileid=${fileId}&reportId=${reportId}&ext=${ext}&type=${type}&title=${title}`
  )
}

export const downloadPdfFile = ({
  fileId,
  reportId = '',
  type = '',
  title = '',
}: {
  fileId?: string
  reportId?: string
  type?: string
  title?: string
}) => {
  download(
    `${baseURL}/report/getPdfFile?fileid=${fileId}&reportId=${reportId}&type=${type}&title=${title}`
  )
}

// 获取public文件
export const getPublicData = async (path: string) => {
  return instance.get(import.meta.env.VITE_PUBLIC_PATH + `${path}?uid=${uuid()}`)
}
