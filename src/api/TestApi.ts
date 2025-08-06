/*
 * @Description:
 * @Author: Chen Fengtao
 * @Date: 2023-02-14 09:31:03
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2023-02-20 14:14:33
 */
import BaseAPI from '@/utils/http/BaseAPI'

class TestApi extends BaseAPI {
  getPost(data: any) {
    return this.get({ url: '/posts/2', params: data })
  }
}

export default new TestApi()
