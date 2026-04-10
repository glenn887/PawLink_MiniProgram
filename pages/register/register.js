Page({
  data: {
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    agreed: false,
    countdown: 0
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
  },

  onCodeInput(e) {
    this.setData({ code: e.detail.value })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  onConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value })
  },

  // 切换协议勾选状态
  toggleAgreement() {
    this.setData({ agreed: !this.data.agreed })
  },

  // 发送验证码
  sendCode() {
    const { phone } = this.data
    
    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }

    // 模拟发送验证码
    let countdown = 60
    this.setData({ countdown })
    
    const timer = setInterval(() => {
      countdown--
      if (countdown <= 0) {
        clearInterval(timer)
        this.setData({ countdown: 0 })
      } else {
        this.setData({ countdown })
      }
    }, 1000)

    wx.showToast({ title: '验证码已发送', icon: 'success' })
    
    // 模拟：123456
    setTimeout(() => {
      wx.showModal({
        title: '演示验证码',
        content: '演示环境下验证码为：123456',
        showCancel: false
      })
    }, 500)
  },

  // 注册
  doRegister() {
    const { phone, code, password, confirmPassword, agreed } = this.data

    // 验证手机号
    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }

    // 验证验证码
    if (!code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' })
      return
    }
    if (code !== '123456') {
      wx.showToast({ title: '验证码错误', icon: 'none' })
      return
    }

    // 验证密码
    if (!password) {
      wx.showToast({ title: '请设置密码', icon: 'none' })
      return
    }
    if (password.length < 6 || password.length > 20) {
      wx.showToast({ title: '密码长度6-20位', icon: 'none' })
      return
    }

    // 验证确认密码
    if (password !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }

    // 验证协议
    if (!agreed) {
      wx.showToast({ title: '请阅读并同意服务协议', icon: 'none' })
      return
    }

    // 模拟注册成功
    wx.showToast({ title: '注册成功', icon: 'success' })
    
    // 保存用户信息
    wx.setStorageSync('isLoggedIn', true)
    wx.setStorageSync('userInfo', {
      avatar: '/images/user.png',
      id: phone.slice(-8),
      nickname: '文创用户',
      gender: '男',
      birthday: '2000-01-01'
    })
    wx.setStorageSync('phone', phone)
    wx.setStorageSync('password', password)

    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' })
    }, 1000)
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
  },

  // 已有账号去登录
  goLogin() {
    wx.navigateBack()
  }
})
