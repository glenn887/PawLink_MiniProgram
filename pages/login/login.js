Page({
  data: {
    phone: '',
    password: '',
    agreed: false
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  // 切换协议勾选状态
  toggleAgreement() {
    this.setData({ agreed: !this.data.agreed })
  },

  // 手机号登录
  phoneLogin() {
    const { phone, password, agreed } = this.data
    
    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }
    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' })
      return
    }
    if (!agreed) {
      wx.showToast({ title: '请先阅读并同意服务协议', icon: 'none' })
      return
    }

    // 模拟登录成功
    wx.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      // 保存登录状态
      wx.setStorageSync('isLoggedIn', true)
      // 保存默认用户信息（如果本地没有的话）
      if (!wx.getStorageSync('userInfo')) {
        wx.setStorageSync('userInfo', {
          avatar: '/images/user.png',
          id: phone.slice(-8),
          nickname: '文创用户',
          gender: '男',
          birthday: '2000-01-01'
        })
      }
      wx.switchTab({ url: '/pages/index/index' })
    }, 1000)
  },

  // 微信登录
  wechatLogin() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: res => {
        // 保存微信用户信息
        wx.setStorageSync('wxUserInfo', res.userInfo)
        wx.setStorageSync('isLoggedIn', true)
        // 保存默认用户信息
        wx.setStorageSync('userInfo', {
          avatar: res.userInfo.avatarUrl || '/images/user.png',
          id: '20260001',
          nickname: res.userInfo.nickName || '微信用户',
          gender: res.userInfo.gender === 1 ? '女' : '男',
          birthday: '2000-01-01'
        })
        wx.showToast({ title: '登录成功', icon: 'success' })
        setTimeout(() => {
          wx.switchTab({ url: '/pages/index/index' })
        }, 1000)
      },
      fail: () => {
        wx.showToast({ title: '登录失败', icon: 'none' })
      }
    })
  },

  // 去注册
  goRegister() {
    wx.navigateTo({
      url: '/pages/register/register'
    })
  },

  // 忘记密码
  forgotPassword() {
    wx.navigateTo({
      url: '/pages/forgotPassword/forgotPassword'
    })
  },

  // 查看服务协议
  showAgreement() {
    wx.navigateTo({
      url: '/pages/serviceAgreement/serviceAgreement'
    })
  },

  // 查看隐私政策
  showPrivacy() {
    wx.navigateTo({
      url: '/pages/privacyPolicy/privacyPolicy'
    })
  }
})
