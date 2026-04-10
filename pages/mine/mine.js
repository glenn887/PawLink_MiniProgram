// 默认用户信息
const defaultUserInfo = {
  avatar: '/images/user.png',
  id: '20260001',
  nickname: '文创用户',
  gender: '男',
  birthday: '2000-01-01'
}

Page({
  data: {
    userInfo: {}
  },

  onLoad() {
    // 初始化用户信息
    this.initUserInfo()
  },

  onShow() {
    // 每次显示页面时刷新用户信息
    this.initUserInfo()
  },

  // 初始化用户信息
  initUserInfo() {
    const userInfo = wx.getStorageSync('userInfo') || defaultUserInfo
    this.setData({ userInfo })
  },

  // 去我的作品
  goWorks() {
    wx.navigateTo({
      url: '/pages/myworks/myworks'
    })
  },

  // 去我的订单
  goOrder() {
    wx.navigateTo({
      url: '/pages/orderList/orderList'
    })
  },

  // 去设置
  goSetting() {
    wx.navigateTo({
      url: '/pages/accountSetting/accountSetting'
    })
  },

  // 联系客服
  goService() {
    wx.navigateTo({
      url: '/pages/aiService/aiService'
    })
  },

  // 关于我们
  goAbout() {
    wx.navigateTo({
      url: '/pages/aboutUs/aboutUs'
    })
  },

  // 切换账号
  switchAccount() {
    wx.navigateTo({
      url: '/pages/switchAccount/switchAccount'
    })
  },

  // 去个人信息
  goPersonalInfo() {
    wx.navigateTo({
      url: '/pages/personalInfo/personalInfo'
    })
  },

  // 退出登录 → 返回登录页
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定退出登录？',
      success: res => {
        if (res.confirm) {
          // 退出时清除本地用户信息
          wx.removeStorageSync('userInfo')
          wx.reLaunch({
            url: '/pages/login/login'
          })
        }
      }
    })
  }
})
