<template>
  <div style="position: relative">
    <div
      v-if="type === '2'"
      class="verify-img-out"
      :style="{ height: parseInt(setSize.imgHeight) + vSpace + 'px' }"
    >
      <div class="verify-img-panel" :style="{ width: setSize.imgWidth, height: setSize.imgHeight }">
        <img
          :src="'data:image/png;base64,' + backImgBase"
          alt=""
          style="width: 100%; height: 100%; display: block"
        />
        <div class="verify-refresh" @click="refresh" v-show="showRefresh">
          <i class="iconfont icon-refresh"></i>
        </div>

        <transition name="tips">
          <span class="verify-tips" v-if="tipWords" :class="passFlag ? 'suc-bg' : 'err-bg'">{{
            tipWords
          }}</span>
        </transition>
      </div>
    </div>
    <!-- 公共部分 -->
    <div
      class="verify-bar-area"
      :style="{ width: setSize.imgWidth, height: barSize.height, 'line-height': barSize.height }"
    >
      <span class="verify-msg" v-text="text"></span>
      <div
        class="verify-left-bar"
        :style="{
          width: leftBarWidth !== undefined ? leftBarWidth : barSize.height,
          height: barSize.height,
          'border-color': leftBarBorderColor,
          transaction: transitionWidth,
        } as any"
      >
        <span class="verify-msg" v-text="finishText"></span>
        <div
          class="verify-move-block"
          @touchstart="start"
          @mousedown="start"
          :style="{
            width: barSize.height,
            height: barSize.height,
            'background-color': moveBlockBackgroundColor,
            left: moveBlockLeft,
            transition: transitionLeft,
          }"
        >
          <i :class="['verify-icon iconfont', iconClass]" :style="{ color: iconColor }"></i>
          <div
            v-if="type === '2'"
            class="verify-sub-block"
            :style="{
              width: Math.floor((parseInt(setSize.imgWidth) * 47) / 310) + 'px',
              height: setSize.imgHeight,
              top: '-' + (parseInt(setSize.imgHeight) + vSpace) + 'px',
              'background-size': setSize.imgWidth + ' ' + setSize.imgHeight,
            }"
          >
            <img
              :src="'data:image/png;base64,' + blockBackImgBase"
              alt=""
              style="width: 100%; height: 100%; display: block; -webkit-user-drag: none"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
/**
 * VerifySlide
 * @description 滑块
 * */
import { aesEncrypt } from './../utils/ase'
import { resetSize } from './../utils/util'
import loginApi from '@/api/login'
import { useLoginStore } from '@/stores/login'

export default {
  name: 'VerifySlide',
  props: {
    captchaType: {
      type: String,
    },
    type: {
      type: String,
      default: '1',
    },
    //弹出式pop，固定fixed
    mode: {
      type: String,
      default: 'fixed',
    },
    vSpace: {
      type: Number,
      default: 5,
    },
    explain: {
      type: String,
      default: '向右滑动完成验证',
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
    blockSize: {
      type: Object,
      default() {
        return {
          width: '50px',
          height: '50px',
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

    const { mode, captchaType, type, blockSize, explain } = toRefs(props) as any
    const { proxy } = getCurrentInstance() as any

    let secretKey = ref(''), //后端返回的ase加密秘钥
      passFlag = ref('') as any, //是否通过的标识
      backImgBase = ref(''), //验证码背景图片
      blockBackImgBase = ref(''), //验证滑块的背景图片
      backToken = ref(''), //后端返回的唯一token值
      startMoveTime = ref('') as any, //移动开始的时间
      endMoveTime = ref('') as any, //移动结束的时间
      tipsBackColor = ref(''), //提示词的背景颜色
      tipWords = ref(''),
      text = ref(''),
      finishText = ref(''),
      setSize = reactive({
        imgHeight: 0,
        imgWidth: 0,
        barHeight: 0,
        barWidth: 0,
      }) as any,
      top = ref(0),
      left = ref(0),
      moveBlockLeft = ref(undefined) as any,
      leftBarWidth = ref(undefined) as any,
      // 移动中样式
      moveBlockBackgroundColor = ref(undefined) as any,
      leftBarBorderColor = ref('#ddd'),
      iconColor = ref(undefined) as any,
      iconClass = ref('icon-right'),
      status = ref(false), //鼠标状态
      isEnd = ref(false), //是够验证完成
      showRefresh = ref(true),
      transitionLeft = ref(''),
      transitionWidth = ref(''),
      startLeft = ref(0)

    const barArea = computed(() => {
      return proxy.$el.querySelector('.verify-bar-area')
    }) as any

    /**
     * 初始化函数
     *
     * @returns {void} 无返回值
     */
    const init = () => {
      text.value = explain.value
      getPicture()
      nextTick(() => {
        let { imgHeight, imgWidth, barHeight, barWidth } = resetSize(proxy)
        setSize.imgHeight = imgHeight
        setSize.imgWidth = imgWidth
        setSize.barHeight = barHeight
        setSize.barWidth = barWidth
        proxy.$parent.$emit('ready', proxy)
      })

      window.removeEventListener('touchmove', function (e) {
        move(e)
      })
      window.removeEventListener('mousemove', function (e) {
        move(e)
      })

      //鼠标松开
      window.removeEventListener('touchend', function () {
        end()
      })
      window.removeEventListener('mouseup', function () {
        end()
      })

      window.addEventListener('touchmove', function (e) {
        move(e)
      })
      window.addEventListener('mousemove', function (e) {
        move(e)
      })

      //鼠标松开
      window.addEventListener('touchend', function () {
        end()
      })
      window.addEventListener('mouseup', function () {
        end()
      })
    }

    watch(type, () => {
      init()
    })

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

    /**
     * 开始滑动事件处理函数
     *
     * @param e 事件对象
     */
    const start = (e: any) => {
      let x = 0
      e = e || window.event
      const isTouchEvent = e.type.startsWith('touch')
      if (isTouchEvent || !e.touches) {
        //兼容PC端
        x = e.clientX
      } else {
        //兼容移动端
        x = e.touches[0].pageX
      }

      // 获取barArea的位置信息一次，避免重复计算
      const barAreaRect = barArea.value.getBoundingClientRect()
      startLeft.value = Math.floor(x - barAreaRect.left)

      startMoveTime.value = +new Date() //开始滑动的时间
      if (!isEnd.value) {
        text.value = ''
        moveBlockBackgroundColor.value = '#337ab7'
        leftBarBorderColor.value = '#337AB7'
        iconColor.value = '#fff'
        e.stopPropagation()
        status.value = true
      }
    }

    /**
     * 处理拖动事件的函数
     *
     * @param e 事件对象
     * @returns 无返回值
     */
    const move = (e: any) => {
      let x = 0
      e = e || window.event
      if (status.value && !isEnd.value) {
        if (!e.touches) {
          //兼容PC端
          x = e.clientX
        } else {
          //兼容移动端
          x = e.touches[0].pageX
        }

        const barAreaRect = barArea.value.getBoundingClientRect()
        let moveBlockLeftTemp = x - barAreaRect.left // 小方块相对于父元素的left值

        // 定义边界值
        const blockSizeHalf = parseInt(blockSize.value.width) / 2
        const minMoveBlockLeft = blockSizeHalf
        const maxMoveBlockLeft = barArea.value.offsetWidth - blockSizeHalf - 2 // 右侧留出2px的边界

        // 限制移动范围
        moveBlockLeftTemp = Math.max(
          minMoveBlockLeft,
          Math.min(moveBlockLeftTemp, maxMoveBlockLeft)
        )

        // 拖动后小方块的left值
        moveBlockLeft.value = `${moveBlockLeftTemp - startLeft.value}px`
        leftBarWidth.value = `${moveBlockLeftTemp - startLeft.value}px`
      }
    }

    /**
     * 结束拖动滑块
     *
     * 该函数会在用户完成拖动滑块的操作后被调用，用于处理滑块拖动结束后的逻辑。
     *
     * @returns 无返回值
     */

    const end = async () => {
      // 获取当前时间，并将其赋值给 endMoveTime 变量，表示滑动结束的时间
      endMoveTime.value = +new Date()
      // 定义常量 IMAGE_WIDTH，表示图片的宽度
      const IMAGE_WIDTH = 310
      // 定义常量 FIXED_Y，表示固定的 Y 坐标值
      const FIXED_Y = 5.0

      // 检查状态是否为真且未结束，如果是，则执行以下逻辑
      if (status.value && !isEnd.value) {
        // 获取滑块左侧的移动距离，并将其转换为像素值
        let moveLeftDistance = parseInt((moveBlockLeft.value || '').replace('px', ''))
        // 根据图片宽度和设置的宽度计算实际的移动距离
        moveLeftDistance = (moveLeftDistance * IMAGE_WIDTH) / parseInt(setSize.imgWidth)

        // 定义一个对象 data，包含验证码类型、加密后的点信息和令牌
        let data = {
          // 验证码类型
          captchaType: captchaType.value,
          // 加密后的点信息
          pointJson: secretKey.value
            ? aesEncrypt(JSON.stringify({ x: moveLeftDistance, y: FIXED_Y }), secretKey.value)
            : JSON.stringify({ x: moveLeftDistance, y: FIXED_Y }),
          // 令牌
          token: backToken.value,
        }

        // 定义一个函数 setTipWords，用于设置提示文字和样式
        const setTipWords = (isSuccess: boolean, message: string) => {
          // 设置通过标志
          passFlag.value = isSuccess
          // 设置提示文字
          tipWords.value = message
          // 根据成功或失败设置滑块背景颜色
          moveBlockBackgroundColor.value = isSuccess ? '#5cb85c' : '#d9534f'
          // 根据成功或失败设置左侧栏边框颜色
          leftBarBorderColor.value = isSuccess ? '#5cb85c' : '#d9534f'
          // 设置图标颜色
          iconColor.value = '#fff'
          // 根据成功或失败设置图标类名
          iconClass.value = isSuccess ? 'icon-check' : 'icon-close'

          // 延迟 1000ms 后清空提示文字
          setTimeout(() => (tipWords.value = ''), 1000)
        }

        // 发送请求检查验证码，并处理响应
        const [error, res] = await loginApi.checkCaptcha(data)

        if (error) return error
        // 定义成功和失败的延迟时间为常量
        const SUCCESS_DELAY = 1500
        const ERROR_DELAY = 1000

        if (res.code === 200) {
          // 设置成功提示文字和样式
          setTipWords(
            true,
            `${((endMoveTime.value - startMoveTime.value) / 1000).toFixed(2)}s验证成功`
          )
          // 隐藏刷新按钮
          showRefresh.value = false
          // 设置结束标志为真
          isEnd.value = true

          // 如果模式为 'pop'，延迟 1500ms 后关闭弹出框并刷新
          if (mode.value === 'pop') {
            setTimeout(() => {
              proxy.$parent.clickShow = false
              refresh()
            }, SUCCESS_DELAY)
          }

          // 触发 captchaSuccess 事件，传递加密后的验证信息
          const captchaVerification = secretKey.value
            ? aesEncrypt(
                backToken.value + '---' + JSON.stringify({ x: moveLeftDistance, y: FIXED_Y }),
                secretKey.value
              )
            : backToken.value + '---' + JSON.stringify({ x: moveLeftDistance, y: FIXED_Y })

          setTimeout(() => {
            tipWords.value = ''
            proxy.$parent.closeBox()
            proxy.$parent.$emit('success', { captchaVerification })
          }, 1000)
        } else {
          // 设置失败提示文字和样式
          setTipWords(false, '验证失败')
          // 延迟 1000ms 后刷新验证码
          setTimeout(refresh, ERROR_DELAY)
          // 触发 error 事件
          proxy.$parent.$emit('error', proxy)

          setTimeout(() => {
            tipWords.value = ''
          }, ERROR_DELAY)
        }

        // 设置状态为 false，表示验证已结束
        status.value = false
      }
    }

    // 重置UI状态
    const resetUI = () => {
      showRefresh.value = true
      finishText.value = ''

      // 使用Vue的nextTick来确保DOM更新后再进行操作
      nextTick(() => {
        transitionLeft.value = 'left .3s'
        moveBlockLeft.value = '0px' // 添加单位，保持一致性

        leftBarWidth.value = undefined
        transitionWidth.value = 'width .3s'

        // 以下属性赋值操作可以合并到上面的响应式变量中
        leftBarBorderColor.value = '#ddd'
        moveBlockBackgroundColor.value = '#fff'
        iconColor.value = '#000'
        iconClass.value = 'icon-right'
        isEnd.value = false

        // 延迟操作应使用Vue的nextTick，确保DOM更新完成
        nextTick(() => {
          transitionWidth.value = ''
          transitionLeft.value = ''
          text.value = explain.value // 直接使用响应式引用
        })
      })
    }

    // 重新获取图片
    const fetchNewImage = () => {
      getPicture()
    }

    /**
     * 刷新验证码
     *
     * @returns 无返回值
     */
    const refresh = () => {
      resetUI()
      fetchNewImage()
    }

    // 请求背景图片和验证图片
    const getPicture = async () => {
      let data = {
        captchaType: captchaType.value,
      }

      const [error, res] = await loginApi.getCaptchaCode(data)

      if (error) return error
      if (res.code === 200) {
        backImgBase.value = res.data.originalImageBase64 // 验证滑块底图信息
        blockBackImgBase.value = res.data.jigsawImageBase64 // 验证滑块图信息
        backToken.value = res.data.token
        secretKey.value = res.data.secretKey
      } else {
        tipWords.value = res.msg
      }
    }

    return {
      secretKey, //后端返回的ase加密秘钥
      passFlag, //是否通过的标识
      backImgBase, //验证码背景图片
      blockBackImgBase, //验证滑块的背景图片
      backToken, //后端返回的唯一token值
      startMoveTime, //移动开始的时间
      endMoveTime, //移动结束的时间
      tipsBackColor, //提示词的背景颜色
      tipWords,
      text,
      finishText,
      setSize,
      top,
      left,
      moveBlockLeft,
      leftBarWidth,
      // 移动中样式
      moveBlockBackgroundColor,
      leftBarBorderColor,
      iconColor,
      iconClass,
      status, //鼠标状态
      isEnd, //是够验证完成
      showRefresh,
      transitionLeft,
      transitionWidth,
      barArea,
      refresh,
      start,
    }
  },
}
</script>
<style scoped lang="less">
@import '../style/verify.less';
</style>
