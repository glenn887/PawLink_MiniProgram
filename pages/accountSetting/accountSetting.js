Page({
  // 跳转收货地址
  goAddress() {
    wx.navigateTo({
      url: '/pages/address/address'
    })
  },

  // 跳转账户与安全
  goAccountSecurity() {
    wx.navigateTo({
      url: '/pages/accountSecurity/accountSecurity'
    })
  },

  // 跳转发票管理
  goInvoice() {
    wx.navigateTo({
      url: '/pages/invoice/invoice'
    })
  },

  // 跳转服务协议
  goServiceAgreement() {
    wx.navigateTo({
      url: '/pages/serviceAgreement/serviceAgreement'
    })
  },

  // 跳转隐私政策
  goPrivacyPolicy() {
    wx.navigateTo({
      url: '/pages/privacyPolicy/privacyPolicy'
    })
  }
})
