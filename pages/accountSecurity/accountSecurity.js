Page({
  data: {
    showModal: false,
    modalType: '',
    modalTitle: '',
    codeText: '获取验证码',
    codeDisabled: false,
    formData: {
      phone: '',
      email: '',
      oldPwd: '',
      newPwd: '',
      confirmPwd: '',
      code: ''
    }
  },

  // 修改手机号
  changePhone() {
    this.setData({
      showModal: true,
      modalType: 'phone',
      modalTitle: '修改手机号',
      formData: { phone: '', email: '', oldPwd: '', newPwd: '', confirmPwd: '', code: '' }
    })
  },

  // 修改登录密码
  changePassword() {
    this.setData({
      showModal: true,
      modalType: 'password',
      modalTitle: '修改登录密码',
      formData: { phone: '', email: '', oldPwd: '', newPwd: '', confirmPwd: '', code: '' }
    })
  },

  // 绑定邮箱
  bindEmail() {
    this.setData({
      showModal: true,
      modalType: 'email',
      modalTitle: '绑定邮箱',
      formData: { phone: '', email: '', oldPwd: '', newPwd: '', confirmPwd: '', code: '' }
    })
  },

  // 修改支付密码
  changePayPassword() {
    this.setData({
      showModal: true,
      modalType: 'payPassword',
      modalTitle: '修改支付密码',
      formData: { phone: '', email: '', oldPwd: '', newPwd: '', confirmPwd: '', code: '' }
    })
  },

  // 绑定微信
  bindWechat() {
    wx.showToast({ title: '微信已绑定', icon: 'success' })
  },

  // 登录记录
  loginHistory() {
    wx.navigateTo({
      url: '/pages/loginHistory/loginHistory'
    })
  },

  // 注销账号
  cancelAccount() {
    wx.showModal({
      title: '注销账号',
      content: '注销后您的所有数据将被清除且无法恢复，确定要注销吗？',
      confirmColor: '#ff4d4f',
      success: res => {
        if (res.confirm) {
          wx.showToast({ title: '账号注销成功', icon: 'success' })
          setTimeout(() => {
            wx.reLaunch({ url: '/pages/login/login' })
          }, 1500)
        }
      }
    })
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showModal: false })
  },

  // 输入处理
  onPhoneInput(e) {
    this.setData({ 'formData.phone': e.detail.value })
  },

  onEmailInput(e) {
    this.setData({ 'formData.email': e.detail.value })
  },

  onOldPwdInput(e) {
    this.setData({ 'formData.oldPwd': e.detail.value })
  },

  onNewPwdInput(e) {
    this.setData({ 'formData.newPwd': e.detail.value })
  },

  onConfirmPwdInput(e) {
    this.setData({ 'formData.confirmPwd': e.detail.value })
  },

  onCodeInput(e) {
    this.setData({ 'formData.code': e.detail.value })
  },

  // 发送验证码
  sendCode() {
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

  // 确认操作
  confirmAction() {
    const { modalType, formData } = this.data
    
    if (modalType === 'phone') {
      if (!formData.phone || formData.phone.length !== 11) {
        wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
        return
      }
    } else if (modalType === 'email') {
      if (!formData.email || !formData.email.includes('@')) {
        wx.showToast({ title: '请输入正确的邮箱', icon: 'none' })
        return
      }
    } else if (modalType === 'password' || modalType === 'payPassword') {
      if (!formData.oldPwd) {
        wx.showToast({ title: '请输入当前密码', icon: 'none' })
        return
      }
      if (!formData.newPwd || formData.newPwd.length < 6) {
        wx.showToast({ title: '新密码至少6位', icon: 'none' })
        return
      }
      if (formData.newPwd !== formData.confirmPwd) {
        wx.showToast({ title: '两次密码不一致', icon: 'none' })
        return
      }
    }

    if (!formData.code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' })
      return
    }

    this.setData({ showModal: false })
    wx.showToast({ title: '修改成功', icon: 'success' })
  }
})
