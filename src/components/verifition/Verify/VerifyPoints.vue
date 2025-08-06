<template>
  <div style="position: relative">
    <div class="verify-img-out">
      <div
        class="verify-img-panel"
        :style="{
          width: setSize.imgWidth,
          height: setSize.imgHeight,
          'background-size': setSize.imgWidth + ' ' + setSize.imgHeight,
          'margin-bottom': vSpace + 'px',
        }"
      >
        <div class="verify-refresh" style="z-index: 3" @click="refresh" v-show="showRefresh">
          <i class="iconfont icon-refresh"></i>
        </div>
        <img
          :src="'data:image/png;base64,' + pointBackImgBase"
          ref="canvas"
          alt=""
          style="width: 100%; height: 100%; display: block"
          @click="bindingClick ? canvasClick($event) : undefined"
        />

        <div
          v-for="(tempPoint, index) in tempPoints"
          :key="index"
          class="point-area"
          :style="{
            'background-color': '#1abd6c',
            color: '#fff',
            'z-index': 9999,
            width: '20px',
            height: '20px',
            'text-align': 'center',
            'line-height': '20px',
            'border-radius': '50%',
            position: 'absolute',
            top: `${parseInt(tempPoint.y - 10 + '')}px`,
            left: `${parseInt(tempPoint.x - 10 + '')}px`,
          }"
        >
          {{ index + 1 }}
        </div>
      </div>
    </div>
    <div
      class="verify-bar-area"
      :style="{
        width: setSize.imgWidth,
        color: barAreaColor,
        'border-color': barAreaBorderColor,
        'line-height': barSize.height,
      }"
    >
      <span class="verify-msg">{{ text }}</span>
    </div>
  </div>
</template>
<script lang="ts">
/**
 * VerifyPoints
 * @description 点选
 * */
import { resetSize } from './../utils/util'
import { aesEncrypt } from './../utils/ase'
import loginApi from '@/api/login'
import { useLoginStore } from '@/stores/login'

export default {
  name: 'VerifyPoints',
  props: {
    //弹出式pop，固定fixed
    mode: {
      type: String,
      default: 'fixed',
    },
    captchaType: {
      type: String,
    },
    //间隔
    vSpace: {
      type: Number,
      default: 5,
    },
    imgSize: {
      type: Object,
      default() {
        return {
          width: '310px',
          height: '155px',
        }
      },
    },
    barSize: {
      type: Object,
      default() {
        return {
          width: '310px',
          height: '40px',
        }
      },
    },
  },
  setup(props) {
    const loginStore = useLoginStore()
    const { isLockUser } = storeToRefs(loginStore)

    const { mode, captchaType } = toRefs(props)
    const { proxy } = getCurrentInstance() as any

    let secretKey = ref(''), //后端返回的ase加密秘钥
      checkNum = ref(3), //默认需要点击的字数
      fontPos = reactive([]), //选中的坐标信息
      checkPosArr = reactive([]) as any, //用户点击的坐标
      num = ref(1), //点击的记数
      pointBackImgBase = ref(''), //后端获取到的背景图片
      pointTextList = reactive([]) as any, //后端返回的点击字体顺序
      backToken = ref(''), //后端返回的token值
      setSize = reactive({
        imgHeight: 0,
        imgWidth: 0,
        barHeight: 0,
        barWidth: 0,
      }),
      tempPoints = reactive([]) as any,
      text = ref(''),
      barAreaColor = ref(undefined) as any,
      barAreaBorderColor = ref(undefined) as any,
      showRefresh = ref(true),
      bindingClick = ref(true)

    /**
     * 初始化页面
     */
    const init = () => {
      // 加载页面
      fontPos.splice(0, fontPos.length)
      checkPosArr.splice(0, checkPosArr.length)
      num.value = 1
      getPicture()

      nextTick(() => {
        // 直接解构赋值到setSize中
        const { imgHeight, imgWidth, barHeight, barWidth } = resetSize(proxy)
        setSize.imgHeight = imgHeight
        setSize.imgWidth = imgWidth
        setSize.barHeight = barHeight
        setSize.barWidth = barWidth

        proxy.$parent.$emit('ready', proxy)
      })
    }

    watch(
      () => isLockUser.value,
      newValue => {
        if (newValue) {
          nextTick(() => {
            // 禁止拖拽
            init()
            proxy.$el.onselectstart = function () {
              return false
            }
          })
        }
      }
    )

    const canvas = ref(null)
    /**
     * 点击画布事件处理函数
     *
     * @param e 事件对象
     */
    const canvasClick = (e: MouseEvent) => {
      const mousePos = getMousePos(canvas, e)

      // 保存用户点击的坐标
      checkPosArr.push(mousePos)

      if (num.value === checkNum.value) {
        // 避免重复获取鼠标位置
        num.value = createPoint(mousePos)

        // 按比例转换坐标值
        const arr = pointTransform(checkPosArr, setSize)
        // 使用splice方法清空数组以保持响应性
        checkPosArr.splice(0, checkPosArr.length, ...arr)

        // 定义延迟时间为常量
        const DELAY_FOR_CREATION = 400
        setTimeout(async () => {
          // 发送后端请求
          const captchaVerification = secretKey.value
            ? aesEncrypt(backToken.value + '---' + JSON.stringify(checkPosArr), secretKey.value)
            : backToken.value + '---' + JSON.stringify(checkPosArr)

          const data = {
            captchaType: captchaType.value,
            pointJson: secretKey.value
              ? aesEncrypt(JSON.stringify(checkPosArr), secretKey.value)
              : JSON.stringify(checkPosArr),
            token: backToken.value,
          } as any

          // 发送请求检查验证码，并处理响应
          const [error, res] = await loginApi.checkCaptcha(data)

          if (error) return error
          // 定义成功和失败的延迟时间为常量
          const SUCCESS_DELAY = 1500
          const ERROR_DELAY = 700
          if (res.code === 200) {
            barAreaColor.value = '#4cae4c'
            barAreaBorderColor.value = '#5cb85c'
            text.value = '验证成功'
            bindingClick.value = false

            if (mode.value === 'pop') {
              setTimeout(() => {
                proxy.$parent.clickShow = false
                refresh()
              }, SUCCESS_DELAY)
            }

            proxy.$parent.$emit('success', { captchaVerification })
          } else {
            proxy.$parent.$emit('error', proxy)
            barAreaColor.value = '#d9534f'
            barAreaBorderColor.value = '#d9534f'
            text.value = '验证失败'

            setTimeout(() => {
              refresh()
            }, ERROR_DELAY)
          }
        }, DELAY_FOR_CREATION)
      } else if (num.value < checkNum.value) {
        // 只有当需要的点击次数还没达到时才继续创建点
        num.value = createPoint(mousePos)
      }
    }

    //获取坐标
    const getMousePos = function (obj: globalThis.Ref<null>, e: { offsetX: any; offsetY: any }) {
      const x = e.offsetX
      const y = e.offsetY
      return { x, y } as any
    }

    //创建坐标点
    const createPoint = function (pos: { x: any; y: any }) {
      tempPoints.push(Object.assign({}, pos))
      return num.value + 1
    }

    const refresh = function () {
      // 清空临时点数组
      tempPoints?.splice(0, tempPoints?.length)

      // 重置颜色和边框颜色
      resetBarAreaColors()

      // 重置点击状态
      bindingClick.value = true

      // 清空字体位置数组
      fontPos?.splice(0, fontPos?.length)

      // 清空用户点击的坐标数组
      checkPosArr?.splice(0, checkPosArr?.length)

      // 重置点击记数
      num.value = 1

      // 重新获取图片
      getPicture()

      // 设置默认文本
      text.value = '验证失败'
      showRefresh.value = true
    }

    // 重置颜色和边框颜色的逻辑
    const resetBarAreaColors = () => {
      barAreaColor.value = '#000'
      barAreaBorderColor.value = '#ddd'
    }

    /**
     * 请求背景图片和验证图片
     *
     * @returns 无返回值
     */
    const getPicture = async () => {
      let data = {
        captchaType: captchaType.value,
      } as any

      const [error, res] = await loginApi.getCaptchaCode(data)

      if (error) return error
      if (res.code === 200) {
        // 设置原始图片Base64编码
        pointBackImgBase.value = res.data.originalImageBase64

        // 设置验证码的Token
        backToken.value = res.data.token

        // 设置密钥
        secretKey.value = res.data.secretKey

        // 设置需要点击的文字列表
        pointTextList.value = res.data.wordList

        // 设置提示文字
        text.value = '请依次点击【' + pointTextList.value.join(',') + '】'
      } else {
        // 设置错误提示文字
        text.value = res.msg
      }
    }

    //坐标转换函数
    const pointTransform = function (pointArr: any[], imgSize: { imgHeight: any; imgWidth: any }) {
      const newPointArr = pointArr.map((p: { x: number; y: number }) => {
        const x = Math.round((310 * p.x) / parseInt(imgSize.imgWidth))
        const y = Math.round((155 * p.y) / parseInt(imgSize.imgHeight))
        return { x, y }
      })
      return newPointArr
    }

    return {
      secretKey,
      checkNum,
      fontPos,
      checkPosArr,
      num,
      pointBackImgBase,
      pointTextList,
      backToken,
      setSize,
      tempPoints,
      text,
      barAreaColor,
      barAreaBorderColor,
      showRefresh,
      bindingClick,
      init,
      canvas,
      canvasClick,
      getMousePos,
      createPoint,
      refresh,
      getPicture,
      pointTransform,
    }
  },
}
</script>
<style scoped lang="less">
@import '../style/verify.less';
</style>
