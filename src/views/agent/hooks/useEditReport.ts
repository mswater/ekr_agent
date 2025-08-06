/*
 * @Author: LYM
 * @Date: 2025-05-07 15:51:35
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-07-23 09:20:08
 * @Description: 智能体编辑报告
 */
import { downloadDoc, downloadPdf } from '@/api/common-api'
import ReportApi from '@/api/report/ReportApi'

/**
 * 异步函数，用于为智能体编辑报告
 *
 * @param data 包含报告标题、数据列表和可选的模板名称的对象
 * @returns 返回包含成功状态、消息和错误信息的对象
 */
export const useEditReportForAgent = async (data: {
  title: string
  list: any[]
  templateName?: string
  source?: string
  folderId?: ''
}) => {
  const params = {
    templateName: 'agent_report.docx', // 公共模板
    ...data,
  }

  const [error, res] = await ReportApi.createReportFromAgent({
    title: params.title,
    folderId: params.folderId || '',
    source: params.source || '智能体',
    template: params.templateName,
    data: params.list,
    category: '智能体',
  })

  if (error) {
    return {
      success: false,
      message: '报告创建失败！',
      error,
    }
  }

  if (res.code === 200) {
    const { reportId, fileId, editUrl } = res.data || {}

    // const url = `${window.location.origin}${
    //   import.meta.env.VITE_PUBLIC_PATH
    // }personal-center/edit-report?reportId=${reportId}&url=${editUrl}&fileId=${fileId}`
    // editUrl && window.open(url, '_blank')
    return {
      success: true,
      data: { reportId, fileId, editUrl },
      // editUrl: url,
      message: '报告创建成功！',
    }
  }

  return {
    success: false,
    message: '报告创建失败！',
  }
}

/**
 * 智能体下载报告
 *
 * @param data 下载报告所需的数据
 * @param data.title 报告标题
 * @param data.list 报告内容列表
 * @param data.templateName 报告模板名称，默认为 'agent_report.docx'
 * @param data.fileType 文件类型，可选值为 'docx' 或 'pdf'，默认为 'docx'
 */
export const useDownReportForAgent = async (data: {
  title: string
  list: any[]
  templateName?: string
  fileType?: 'docx' | 'pdf' // 文件类型
  folderId?: string
  source?: string
}) => {
  const params = {
    templateName: 'agent_report.docx', // 公共模板
    ...data,
  }

  const [error, res] = await ReportApi.createReportFromAgent({
    template: params.templateName,
    data: params.list,
    title: params.title,
    folderId: params.folderId || '',
    source: params.source || '智能体',
    category: '智能体',
  })

  if (error) return

  if (res.code === 200) {
    if (params.fileType === 'pdf') {
      downloadPdf({
        fileId: res.data.fileId,
      })
    } else {
      downloadDoc({
        fileId: res.data.fileId,
      })
    }
  }
}

export const editReport = async (data: { fileId: string; editUrl: string; reportId: string }) => {
  const url = `${window.location.origin}${
    import.meta.env.VITE_PUBLIC_PATH
  }personal-center/edit-report?reportId=${data.reportId}&url=${data.editUrl}&fileId=${data.fileId}`
  data.editUrl && window.open(url, '_blank')
}

export const createReportForAgent = async (data: {
  title: string
  list: any[]
  templateName?: string
  source?: string
  folderId?: ''
}) => {
  const params = {
    templateName: 'agent_report.docx', // 公共模板
    ...data,
  }

  const [error, res] = await ReportApi.createReportFromAgent({
    title: params.title,
    folderId: params.folderId || '',
    source: params.source || '智能体',
    template: params.templateName,
    data: params.list,
    category: '智能体',
  })

  if (error) {
    return {
      success: false,
      message: '报告创建失败！',
      error,
    }
  }

  if (res.code === 200) {
    const { reportId, fileId, editUrl } = res.data || {}

    // const url = `${window.location.origin}${
    //   import.meta.env.VITE_PUBLIC_PATH
    // }personal-center/edit-report?reportId=${reportId}&url=${editUrl}&fileId=${fileId}`
    // editUrl && window.open(url, '_blank')
    return {
      success: true,
      data: { reportId, fileId, editUrl },
      // editUrl: url,
      message: '报告创建成功！',
    }
  }

  return {
    success: false,
    message: '报告创建失败！',
  }
}

export const formatAnswerList: any = (list: any[], agentName: string) => {
  const tempList: any = list //.filter(item => item.type !== 'chart')

  const tempSectionList: any = []
  if (tempList.length && tempList[0].type !== 'title') {
    tempSectionList.push([
      {
        name: 'title',
        type: 'txt',
        val: '',
      },
      {
        name: 'para',
        type: 'list',
        val: [],
      },
    ])
  }
  for (let i = 0; i < tempList.length; i++) {
    console.log('tempList[i]', tempList[i])
    if (tempList[i].type === 'title') {
      tempSectionList.push([
        {
          name: 'title',
          type: 'txt',
          val: tempList[i].data.name,
        },
        {
          name: 'para',
          type: 'list',
          val: [],
        },
      ])
    }
    if (tempList[i].type === 'text') {
      tempSectionList[tempSectionList.length - 1][1].val.push([
        /* {
          name: 'content',
          type: 'txt',
          val: tempList[i].content,
        }, */
        {
          name: 'mymdTxt',
          type: 'markdownTxt',
          val: tempList[i].content,
        },
      ])
    }
    if (tempList[i].type === 'chart') {
      if (tempList[i].componentRef.chartRef?.getDataURL()) {
        tempSectionList[tempSectionList.length - 1][1].val.push([
          {
            name: 'pic',
            type: 'pic',
            val: tempList[i].componentRef.chartRef?.getDataURL(),
          },
          {
            name: 'mymdTxt',
            type: 'markdownTxt',
            val: '',
          },
        ])
      }
    }
  }

  return {
    title: agentName + '报告',
    list: [
      {
        name: 'docTitle',
        type: 'txt',
        val: agentName + '报告',
      },
      {
        name: 'section',
        type: 'list',
        val: tempSectionList,
      },
    ],
    source: agentName,
  }
}
