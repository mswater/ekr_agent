/*
 * @Description: pinia实列
 * @Author: LYM
 * @Date: 2023-03-10 13:50:27
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2023-03-29 15:35:14
 */
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export default pinia
