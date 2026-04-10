Page({
  data: {
    accountList: [
      {
        id: '20260002',
        name: '设计师小王',
        avatar: '/images/user.png'
      },
      {
        id: '20260003',
        name: '管理员账户',
        avatar: '/images/user.png'
      }
    ]
  },

  // 选择账号（查看信息）
  selectAccount(e) {
    const id = e.currentTarget.dataset.id
    const account = this.data.accountList.find(item => item.id === id)
    if (account) {
      wx.showModal({
        title: '账号信息',
        content: `账号：${account.name}\nID：${account.id}`,
        showCancel: false
      })
    }
  },

  // 登录该账号
  loginAsAccount(e) {
    const id = e.currentTarget.dataset.id
    const account = this.data.accountList.find(item => item.id === id)
    if (account) {
      wx.showModal({
        title: '切换账号',
        content: `确定切换到账号 "${account.name}" 吗？`,
        success: res => {
          if (res.confirm) {
            wx.showToast({ title: '正在切换...', icon: 'loading' })
            setTimeout(() => {
              // 模拟登录成功，跳转到首页
              wx.reLaunch({
                url: '/pages/index/index'
              })
            }, 1000)
          }
        }
      })
    }
  },

  // 添加新账号
  addNewAccount() {
    wx.showModal({
      title: '添加新账号',
      content: '确定要添加新账号吗？',
      confirmText: '确定',
      cancelText: '取消',
      success: res => {
        if (res.confirm) {
          // 跳转到登录页添加新账号
          wx.reLaunch({
            url: '/pages/login/login'
          })
        }
      }
    })
  }
})
