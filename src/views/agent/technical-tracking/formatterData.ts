export const formPunchData = (data: any, title?: string) => {
  const punchChartData = {
    xData: [] as any,
    yData: [] as any,
    data: [],
    legendData: [],
  }
  const barChartData = {
    xData: [] as any,
    barData: [] as any,
    legendData: [] as any,
  }

  let columns: any = []
  const { legendData, barData, xData } = data

  punchChartData.xData = xData || []
  punchChartData.yData = legendData || []
  punchChartData.legendData = legendData || []

  const punchArr: any = []
  barData?.map((item: any, index: number) => {
    punchArr.push({
      name: legendData[index],
      data: item.map((ite: any, ind: number) => [ind, index, ite]),
    })
  })

  punchChartData.data = punchArr

  // 柱状图
  barChartData.xData = xData
  barChartData.legendData = legendData
  const barArr: any = []
  barData?.map((item: any, index: number) => {
    barArr.push({
      name: legendData[index],
      data: item,
    })
  })
  barChartData.barData = barArr

  // 表格
  const result: any = legendData?.map((legend: any, index: number) => {
    const dataObj: any = {
      name: legend,
    }

    xData?.forEach((x: any, i: number) => {
      dataObj[`${legend}-${x}`] = barData[index][i] ? barData[index][i] : 0
    })

    return dataObj
  })

  columns = [
    {
      title: title ? title : '申请人',
      key: 'name',
      fixed: 'left',
      width: 200,
    },
  ]
  xData?.map((item: any) => {
    columns.push({
      title: item,
      key: item,
      render: (row: any) => {
        const key = row.name + '-' + item
        return row[key] || '0'
      },
    })
  })
  return {
    punchData: punchChartData,
    formTable: result,
    formColumns: columns,
    barData: barChartData,
  }
}

const transformData = (obj: any, resKey: { xKey: string; yKey: string }) => {
  const result = []
  for (const name in obj) {
    for (const patent of obj[name]) {
      const key = `${patent[resKey.yKey]}-${patent[resKey.xKey]}`
      let patentObj: any = result.find(item => item[resKey.yKey] === patent[resKey.yKey])
      if (!patentObj && patent[resKey.xKey]) {
        patentObj = { [resKey.yKey]: patent[resKey.yKey] }
        result.push(patentObj)
      }
      if (patent[resKey.xKey]) patentObj[key] = Number(patent.count)
    }
  }

  return result
}

// 反转数据
const classifyPatents = (data: any, resKey: { xKey: string; yKey: string }) => {
  const classified: any = {}

  for (const company in data) {
    for (const patent of data[company]) {
      const classify: any = patent[resKey.xKey]
      if (!classified[classify]) {
        classified[classify] = []
      }
      classified[classify].push({
        ...patent,
      })
    }
  }

  const output = []

  for (const classify in classified) {
    const patents = classified[classify]
    const resultObj: any = {
      patentClassify: classify,
    }

    for (const patent of patents) {
      const { count } = patent
      const key = `${classify}-${patent[resKey.yKey]}`
      resultObj[key] = parseInt(count, 10) // 将字符串转换为整数
    }

    output.push(resultObj)
  }

  return output
}

// {xAxis, yAxis} 气泡图数据结构格式化
export const formattedPunchData = (
  xAxis: any,
  yAxis: any,
  resKey: { xKey: string; yKey: string },
  chartOther: any
) => {
  const yAxisData = yAxis || {}
  const punchData: any = {
    xName: chartOther.xName,
    yName: chartOther.yName,
    xData: [] as any,
    yData: [] as any,
    data: [] as any,
  }

  punchData.xData = xAxis?.map((item: any) => item.replace(';', '')) || []
  punchData.yData = Object.keys(yAxisData)

  const arr: any = []
  for (const key in yAxisData) {
    const filterArr = yAxisData[key].map((ite: any) => ite[resKey.xKey])
    yAxisData[key].map((item: any) => {
      arr.push(item)
    })
    punchData.xData?.map((xItem: any) => {
      if (!filterArr.includes(xItem)) {
        yAxisData[key].push({
          [resKey.yKey]: key,
          [resKey.xKey]: xItem,
          count: 0,
        })
      }
    })
    yAxisData[key] = yAxisData[key]
      .map((patent: any) => patent[resKey.xKey]) // 提取公共部分
      .sort((a: any, b: any) => punchData.xData.indexOf(a) - punchData.xData.indexOf(b)) //  排序
      .map((item: any) => yAxisData[key].find((patent: any) => patent[resKey.xKey] === item))
  }

  const punchArr: any = arr.map((item: any) => {
    const yi = punchData.yData?.findIndex((ite: any) => item[resKey.yKey] === ite)
    const xi = punchData.xData?.findIndex((ite: any) => item[resKey.xKey] === ite)
    item.data = [xi, yi, Number(item.count)]
    return item.data
  })

  const filArr = []
  let flag = false
  const fillItemArr: any = []
  punchArr.map((item: any) => {
    if (item.length === 3) {
      if (item[2] > 0) fillItemArr.push(item[2])
    } else {
      fillItemArr.push(item.filter((ite: any) => ite && ite !== 0))
    }
    filArr.push(...fillItemArr)
  })
  flag = filArr.length > 0 ? true : false

  // 表格
  let formatTableData: any = []
  let tableColumns: any = []
  if (chartOther.isReverse) {
    tableColumns = [
      {
        title: chartOther.colTit,
        key: resKey.xKey,
        fixed: 'left',
        width: 200,
      },
    ]

    formatTableData = classifyPatents(yAxisData, resKey)

    if (chartOther.patentClaDesc) {
      tableColumns.push({
        title: '定义',
        width: 200,
        key: 'patentClaDesc',
        render: (row: any) => {
          return chartOther.patentClaDesc[row[resKey.xKey]]
        },
      })

      formatTableData = formatTableData.map((item: any) => {
        return {
          ...item,
          patentClaDesc: chartOther.patentClaDesc[item.patentClassify],
        }
      })
    }
  } else {
    tableColumns = [
      {
        title: chartOther.colTit,
        key: resKey.yKey,
        fixed: 'left',
        width: 200,
      },
    ]
    formatTableData = transformData(yAxisData, resKey)

    if (chartOther.patentClaDesc) {
      tableColumns.push({
        title: '定义',
        width: 200,
        key: 'patentClaDesc',
        render: (row: any) => {
          return chartOther.patentClaDesc[row[resKey.yKey]]
        },
      })
      formatTableData = formatTableData.map((item: any) => {
        return {
          ...item,
          patentClaDesc: chartOther.patentClaDesc
            ? chartOther.patentClaDesc[item.patentClassify]
            : '',
        }
      })
    }
  }

  // 柱状图
  let barData = []
  if (flag) {
    punchData.data = [
      {
        name: '申请人数',
        data: punchArr,
      },
    ]
    for (const key in yAxisData) {
      const barArr: any = []
      yAxisData[key]?.map((item: any) => {
        if (punchData.xData.includes(item[resKey.xKey])) {
          barArr.push(Number(item.count))
        }
      })
      barData.push({
        name: key,
        data: barArr,
      })
    }
    if (chartOther.isReverse) {
      punchData.yData?.map((item: any) => {
        tableColumns.push({
          title: item,
          key: item,
          render: (row: any) => {
            const key = row[resKey.xKey] + '-' + item
            return row[key] || '0'
          },
        })
      })
    } else {
      punchData.xData?.map((item: any) => {
        tableColumns.push({
          title: item,
          key: item,
          render: (row: any) => {
            const key = row[resKey.yKey] + '-' + item
            return row[key] || '0'
          },
        })
      })
    }
  } else {
    punchData.data = []
    barData = []
  }

  return {
    punchData,
    yAxisData,
    formatTableData,
    tableColumns,
    barData,
  }
}

// 竞争分析 横向图表数据格式化
export const formattedHBData = (data: any) => {
  const chartData = {
    legendData: [],
    yAxisData: [],
    data: [],
  }
  let tableData = []
  let columns: any = []

  const { legendData, barData, yData } = data

  chartData.legendData = legendData || []
  chartData.yAxisData = yData || []
  const barArr: any = []
  barData?.map((item: any, index: number) => {
    let openNo: any = []
    openNo = item.map((ite: any) => ite.openNo)
    yData?.map((ite: any) => {
      if (!openNo.includes(ite)) {
        item.push({
          currentApplier: legendData[index],
          openNo: ite,
          count: 0,
        })
      }
    })
  })

  // 创建一个映射，以便快速查找 openNo 在 yData 中的索引
  const orderMap = new Map(yData?.map((openNo: any, index: number) => [openNo, index]))

  barData?.forEach((subArr: any) => {
    subArr.sort((a: any, b: any) => {
      const orderA: any = orderMap.get(a.openNo)
      const orderB: any = orderMap.get(b.openNo)
      if (orderA !== undefined && orderB === undefined) return -1
      if (orderA === undefined && orderB !== undefined) return 1
      if (orderA !== undefined && orderB !== undefined) return orderA - orderB
      return a.openNo.localeCompare(b.openNo)
    })
  })

  legendData?.map((item: any, index: number) => {
    barArr.push({
      name: item,
      data: barData[index]?.map((ite: any) => ite.count),
    })
  })
  chartData.data = barArr

  // 图表
  const result: any = []
  barData?.map((item: any) => {
    item.map((ite: any) => {
      const key = `${ite.openNo}-${ite.currentApplier}`
      let patentObj: any = result.find((cItem: any) => cItem.currentApplier === ite.currentApplier)
      if (!patentObj) {
        patentObj = { currentApplier: ite.currentApplier }
        result.push(patentObj)
      }
      patentObj[key] = Number(ite.count)
    })
  })
  tableData = result
  columns = [
    {
      title: '申请人',
      key: 'currentApplier',
    },
  ]
  yData?.map((item: any) => {
    columns.push({
      title: item,
      key: item,
      render: (row: any) => {
        const key = item + '-' + row.currentApplier
        return row[key] || '0'
      },
    })
  })

  return {
    data: chartData,
    formTable: tableData,
    formColumns: columns,
  }
}
