<template>
  <QaOnly v-if="searchKey" :searchKey="searchKey" :activeComponent="activeComponent"></QaOnly>
  <div class="agent-qa" v-else>
    <div class="home-con">
      <img class="logo" src="@/assets/images/agent/home/logo.png" />
      <p class="title-intro">问答×分析×报告×监控——科技智能体，一站式解锁创新竞争力！</p>
      <BottomInputModule fromPage="index" @handleSend="handleQaSend" />
      <div class="hot-intro">
        <h2><img src="@/assets/images/agent/home/hot.png" />热门问答</h2>
        <ul class="text-list">
          <li
            v-for="(item, index) in hotQuestionList"
            :key="index"
            @click="handleQaSend(item.question)"
          >
            {{ item.question }}
          </li>
        </ul>
      </div>
      <div class="hot-intro">
        <h2><img src="@/assets/images/agent/home/hot.png" />热门智能体</h2>
        <ul class="img-text-list">
          <li @click="goPage('/agent/technicalTracking')">
            <div class="img-box">
              <img src="@/assets/images/agent/home/icon-1.png" />
              <h3>技术跟踪</h3>
            </div>
            <p>
              <n-ellipsis style="max-width: 238px" :line-clamp="2">
                深度扫描发展现状、科研突破与竞争态势，精准推演未来创新路径。
              </n-ellipsis>
            </p>
          </li>
          <li @click="goPage('/agent/competition')">
            <div class="img-box">
              <img src="@/assets/images/agent/home/icon-2.png" />
              <h3>竞争分析</h3>
            </div>
            <p>
              <n-ellipsis style="max-width: 238px" :line-clamp="2">
                量化对标、领域制图、价值评估，一键生成深度竞争洞察报告。
              </n-ellipsis>
            </p>
          </li>
          <li @click="goPage('/agent/region')">
            <div class="img-box">
              <img src="@/assets/images/agent/home/icon-3.png" />
              <h3>区域分析</h3>
            </div>
            <p>
              <n-ellipsis style="max-width: 238px" :line-clamp="2">
                全景扫描专利布局，深挖技术热点、核心玩家与价值网络，赋能区域决策。
              </n-ellipsis>
            </p>
          </li>
          <li @click="goPage('/agent/company')">
            <div class="img-box">
              <img src="@/assets/images/agent/home/icon-4.png" />
              <h3>公司分析</h3>
            </div>
            <p>
              <n-ellipsis style="max-width: 238px" :line-clamp="2">
                全景扫描技术资产，透视人才网络、合作生态与战略流动，定位创新核心。
              </n-ellipsis>
            </p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import BottomInputModule from './components/BottomInputModule.vue'
import QaOnly from './QaOnly.vue'

const hotQuestionList = ref([
  {
    question: '小米汽车和小鹏汽车近5年发布专利情况',
  },
  {
    question: '请帮我生成一份“土壤生态修复”技术的专利全景分析报告',
  },
  {
    question: '请帮我生成一份杭州市机器人产业专利分析报告',
  },
  {
    question: '请帮我生成一份同方威视的专利技术分析报告',
  },
  {
    question: '提升汽车转向性能的技术交底书',
  },
  {
    question: '请帮我生成一份“转向系统”理论研究报告',
  },
])
const searchKey = ref('')
const activeComponent = ref('')
const handleQaSend = (inputStr: string, activeSelectComponent?: string) => {
  searchKey.value = inputStr
  activeComponent.value = activeSelectComponent as string
}

const router = useRouter()
const goPage = (path: string) => {
  const { href } = router.resolve({
    path,
    query: {},
  })

  window.open(href, '_self')
}
</script>

<style scoped lang="less">
.agent-qa {
  height: calc(100vh - 10px);
  background: url(/src/assets/images/agent/right-bj-2.png) no-repeat;
  background-attachment: fixed;
  background-size: 100% 100%;
  background-position-x: 60px;
  position: relative;
  .home-con {
    width: 1010px;
    margin: 0 auto;
    padding: 130px 0 75px;
    text-align: center;
    .logo {
      display: inline-block;
    }
    .title-intro {
      margin-top: 35px;
      line-height: 30px;
      font-size: 18px;
      color: #4a5d7f;
    }
    .hot-intro {
      h2 {
        text-align: left;
        font-size: 18px;
        font-weight: bold;
        color: #333333;
        img {
          margin-right: 10px;
          vertical-align: text-bottom;
        }
      }
      .text-list {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        padding: 10px 0 0;
        li {
          height: 30px;
          line-height: 28px;
          padding: 0 15px;
          margin: 0 16px 16px 0;
          font-size: 13px;
          color: #5d6584;
          border-radius: 15px;
          border: solid 1px #eef1f4;
          background: #ffffff;
          cursor: pointer;
          &:hover {
            color: #4344e7;
          }
        }
      }
      .img-text-list {
        display: flex;
        justify-content: space-between;
        padding: 20px 0;
        li {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 240px;
          height: 156px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.8);
          box-shadow: 0px 0px 20px 0px rgba(25, 71, 145, 0.1);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          .img-box {
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: flex-start;
            margin-bottom: 20px;
            img {
              display: inline-block;
              width: 50px;
              height: 50px;
            }
            h3 {
              margin: 0 0 0 10px;
              font-size: 18px;
              font-weight: bold;
              color: #000000;
            }
          }
          i {
            position: absolute;
            top: 8px;
            left: 13px;
            width: 20px;
            height: 22px;
            line-height: 22px;
            font-size: 13px;
            color: #32415a;
            font-style: normal;
          }
          p {
            line-height: 18px;
            font-size: 14px;
            color: #32415a;
            text-align: left;
            line-height: 20px;
          }
          &:hover {
            border: 1px solid #aaa2fd;
            background: linear-gradient(180deg, #f2efff 0%, #ffffff 87%);
          }
        }
      }
    }
  }
  &::before {
    content: '';
    position: absolute;
    top: 90px;
    left: 70px;
    width: 196px;
    height: 196px;
    background: url(@/assets/images/agent/logo.png) no-repeat;
  }
}
</style>
