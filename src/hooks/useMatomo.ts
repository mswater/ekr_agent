/*
 * @Description:埋点组合式函数
 * @Author: mamengru
 * @Date: 2023-07-12 14:23:17
 * @LastEditors: mamengru
 * @LastEditTime: 2023-07-13 16:01:19
 */

export const useMatomo = () => {
  // const { proxy } = getCurrentInstance() as any
  //搜索关键词埋点
  const trackSiteSearchKeyword = (searchStr: any, category: any, searchCount: number) => {
    if (searchStr instanceof Array) {
      searchStr.map((item: any) => {
        window._paq.push(['trackSiteSearch', item.items[0].uv, category, searchCount])
      })
    } else {
      window._paq.push(['trackSiteSearch', searchStr, category, searchCount])
    }
  }
  //登录设置用户id
  const setUserId = (userId: string) => {
    window._paq.push(['setUserId', userId])
    window._paq.push(['trackPageView'])
  }
  //退出登录重置用户id
  const resetUserId = () => {
    window._paq.push(['resetUserId'])
    window._paq.push(['appendToTrackingUrl', 'new_visit=1'])
    window._paq.push(['trackPageView'])
    window._paq.push(['appendToTrackingUrl', ''])
  }
  return {
    trackSiteSearchKeyword,
    setUserId,
    resetUserId,
  }
}
