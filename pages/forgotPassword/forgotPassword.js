Page({
  data: {
    phone: '',
    code: '',
    newPassword: '',
    confirmPassword: '',
    codeText: '获取验证码',
    codeDisabled: false
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
  },

  onCodeInput(e) {
    this.setData({ code: e.detail.value })
  },

  onNewPasswordInput(e) {
    this.setData({ newPassword: e.detail.value })
  },

  onConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value })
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

    let countdown = 60
    this.setData({ codeDisabled: true, codeText: `${countdown}s` })

    const timer = setInterval(() => {
      countdown--
      if (countdown <= 0) {
        clearInterval(timer)
        this.setData({ codeDisabled: false, codeText: '获取验证码' })
      } else {
        this.setData({ codeText: `${countdown}s` })
      }
    }, 1000)

    wx.showToast({ title: '验证码已发送', icon: 'success' })
  },

  // 确认重置
  doReset() {
    const { phone, code, newPassword, confirmPassword } = this.data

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
    if (code.length !== 6) {
      wx.showToast({ title: '验证码为6位数字', icon: 'none' })
      return
    }

    // 验证新密码
    if (!newPassword) {
      wx.showToast({ title: '请输入新密码', icon: 'none' })
      return
    }
    if (newPassword.length < 6 || newPassword.length > 20) {
      wx.showToast({ title: '密码6-20位', icon: 'none' })
      return
    }

    // 验证确认密码
    if (newPassword !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }

    // 模拟重置成功
    wx.showToast({ title: '密码重置成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  }
})
