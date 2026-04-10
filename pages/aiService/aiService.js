// 智能客服页面
// pages/aiService/aiService.js
Page({
  data: {
    inputVal: "",
    chatList: [],
    scrollTop: 0,
    isLoading: false
  },

  // 输入框绑定
  onInput(e) {
    this.setData({ inputVal: e.detail.value })
  },

  // 发送消息
  sendMessage() {
    const msg = this.data.inputVal.trim()
    if (!msg) {
      wx.showToast({ title: "请输入问题哦~", icon: "none" })
      return
    }

    // 1. 添加用户消息（type: user → 右对齐）
    const newList = [...this.data.chatList, {
      type: "user",
      content: msg
    }]

    this.setData({
      chatList: newList,
      inputVal: "",
      isLoading: true
    })
    this.scrollToBottom()

    // 2. 调用后端接口
    wx.request({
      url: "http://10.2.113.73:5000/api/chat",
      method: "POST",
      header: { "Content-Type": "application/json" },
      data: { message: msg },
      success: (res) => {
        if (res.statusCode === 200 && res.data?.reply) {
          // 3. 添加客服消息（type: ai → 左对齐）
          newList.push({
            type: "ai",
            content: res.data.reply
          })
        } else {
          newList.push({
            type: "ai",
            content: "😺 抱歉，暂时无法回答哦~"
          })
        }
      },
      fail: () => {
        newList.push({
          type: "ai",
          content: "❌ 连接失败，请检查后端~"
        })
      },
      complete: () => {
        this.setData({
          chatList: newList,
          isLoading: false
        })
        this.scrollToBottom()
      }
    })
  },

  // 滚动到底部
  scrollToBottom() {
    this.setData({ scrollTop: 999999 })
  },

  // 页面加载：自动打招呼（type: ai → 左对齐）
  onLoad() {
    this.setData({
      chatList: [{
        type: "ai",
        content: "😺 你好呀～我是PawLink锡院萌宠守护智能客服，有任何问题都可以问我哦！"
      }]
    })
    this.scrollToBottom()
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      chatList: [{
        type: "ai",
        content: "😺 你好呀～我是PawLink锡院萌宠守护智能客服，有任何问题都可以问我哦！"
      }]
    })
    this.scrollToBottom()
    wx.stopPullDownRefresh()
  }
})