/*
 * @Author: LYM
 * @Date: 2024-06-22 14:13:43
 * @LastEditors: LYM
 * @LastEditTime: 2024-06-26 10:25:17
 * @Description: 撤销和回退
 */

// 创建栈
const createStack = () => {
  let list = [] as Array<any>
  return {
    /**
     * 入栈
     * @param {*} data
     */
    push(data: any) {
      list.push(data)
    },

    /**
     * 出栈
     */
    pop() {
      return list.pop()
    },

    size() {
      return list?.length
    },

    empty() {
      return list?.length === 0
    },

    clear() {
      list = []
    },

    shift() {
      list.shift()
    },

    peek() {
      return list[list.length - 1]
    },

    getList() {
      return list
    },
  }
}

// 创建记录
export const createRecord = (MAX_LIMIT = 6) => {
  const undoStack = createStack()
  const rollBackStack = createStack()
  return {
    //获取可撤销栈 栈顶的数据
    //用于展示
    getTopValue() {
      return undoStack.peek()
    },
    //添加记录
    //把数据直接添加到可撤销栈内
    //并且清空可回退栈
    addRecord(data: any) {
      //当可撤销栈的大小大于最大的限制的话
      //那么需要删除头结点
      if (undoStack.size() >= MAX_LIMIT) {
        undoStack.shift()
      }

      undoStack.push(data)
      rollBackStack.clear()
    },
    //撤销
    //检测可撤销栈是否为空，为空的话什么也不做
    //不然把可撤销栈出栈的数据添加到可回退栈内
    undoRecord() {
      if (undoStack.empty()) return
      const data = undoStack.pop()
      rollBackStack.push(data)
      return data
    },
    //回退
    //检测可回退栈是否为空，为空的话什么也不做
    //把可回退栈出栈的数据添加到可撤销栈内
    rollbackRecord() {
      if (rollBackStack.empty()) return
      const data = rollBackStack.pop()
      undoStack.push(data)
      return data
    },
    getUndoStack() {
      return undoStack.getList()
    },
    getRollbackStack() {
      return rollBackStack.getList()
    },
  }
}

// 更新数据
const updateData = (record: any) => {
  const currentView = record.getTopValue()
  const undoList = record.getUndoStack()
  const rollbackList = record.getRollbackStack()

  return {
    currentView,
    undoList,
    rollbackList,
  }
}

// 撤销
export const onUndo = (record: any) => {
  record.undoRecord()
  const data = updateData(record)
  return data
}

// 回退
export const onBack = (record: any) => {
  record.rollbackRecord()
  const data = updateData(record)
  return data
}

// 添加记录数据
export const addRecord = (record: any, data: any) => {
  record.addRecord(data)
  updateData(record)
}
