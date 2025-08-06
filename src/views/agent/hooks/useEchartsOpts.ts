/*
 * @Description: 图表组件 公共部分
 * @Author: Wu Fengmin
 * @Date: 2023-08-16 14:43:16
 * @LastEditors: Wu Fengmin
 * @LastEditTime: 2025-06-25 15:23:12
 */

// 顶部折线图-多条线  使用dataset
export const useTopLineOptions = (data: Array<Array<string>>) => {
  const firstItem = data.length ? data[0].slice(1) : []

  const series = firstItem.map((item, index) => {
    if (index === 3) {
      return {
        type: 'line',
        symbol: 'none',
        smooth: true,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(253, 134, 106, 0.5)', // 0% 处的颜色
              },
              {
                offset: 0.8,
                color: 'rgba(253, 134, 106, 0.1)', // 100% 处的颜色
              },
            ],
            global: false,
          },
        },
      }
    }
    return {
      type: 'line',
      symbol: 'none',
      smooth: true,
    }
  })

  const options = {
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      show: false,
    },
    grid: {
      left: '6%',
      right: '8%',
      bottom: '10%',
      top: '10%',
      containLabel: true,
    },
    dataset: {
      source: data,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      axisLabel: {
        color: '#748095',
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#D1DFED',
          opacity: 0.3,
        },
      },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#748095',
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#D1DFED',
          opacity: 0.3,
        },
      },
      splitLine: {
        show: false,
      },
    },
    series,
  }
  return options
}
