Page({
  data: {
    loginHistory: [
      {
        id: 1,
        deviceType: 'mobile',
        deviceName: 'iPhone 15 Pro',
        location: '北京市 朝阳区',
        loginTime: '2026-04-06 14:30',
        status: 'success',
        statusText: '登录成功',
        isCurrent: true
      },
      {
        id: 2,
        deviceType: 'mobile',
        deviceName: '小米 14 Ultra',
        location: '上海市 浦东新区',
        loginTime: '2026-04-05 09:15',
        status: 'success',
        statusText: '登录成功',
        isCurrent: false
      },
      {
        id: 3,
        deviceType: 'pc',
        deviceName: 'Windows Chrome',
        location: '北京市 海淀区',
        loginTime: '2026-04-03 20:45',
        status: 'success',
        statusText: '登录成功',
        isCurrent: false
      },
      {
        id: 4,
        deviceType: 'mobile',
        deviceName: '华为 Mate60 Pro',
        location: '广州市 天河区',
        loginTime: '2026-04-01 11:20',
        status: 'failed',
        statusText: '登录失败',
        isCurrent: false
      }
    ]
  }
})
