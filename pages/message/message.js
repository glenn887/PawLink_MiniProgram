Page({
  data: {
    msgList: [
      {
        avatar: "/images/user.png",
        title: "Agent1生成完成",
        content: "你的二次元动物IP已制作完成",
        time: "13:30",
        unread: true
      },
      {
        avatar: "/images/user.png",
        title: "文创上架通知",
        content: "你的商品已自动上架商城",
        time: "昨天",
        unread: false
      },
      {
        avatar: "/images/user.png",
        title: "系统提示",
        content: "欢迎使用AI文创生成平台",
        time: "3天前",
        unread: false
      }
    ]
  },

  // 点击消息跳转
  clickMsg(e) {
    wx.showToast({
      title: "查看消息详情",
      icon: "none"
    })
  }
})