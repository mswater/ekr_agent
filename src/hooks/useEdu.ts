/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2025-06-11 15:02:26
 * @LastEditors: LYM
 * @LastEditTime: 2025-07-14 17:44:43
 */
import { cloneDeep } from 'lodash-es'
import type { MenuOption } from 'naive-ui'

export const useEdu = () => {
  const isEdu = ref(false)
  watchEffect(() => {
    isEdu.value = !!useRoute()?.query?.edu
  })

  const getEduMenuOptions = (menuOptions: MenuOption[]) => {
    return cloneDeep(menuOptions)
      .filter(item => item.edu || item.children?.some(child => child.edu))
      .map(item => {
        if (item.children) {
          item.children = item.children.filter(child => child.edu)
        }
        return item
      })
  }

  return {
    isEdu,
    getEduMenuOptions,
  }
}
