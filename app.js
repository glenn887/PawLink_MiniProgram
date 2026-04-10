App({
  onLaunch() {
    console.log("PawVersion 小程序启动")
  },
  globalData: {
    userInfo: null,
    workList: [], // 存储Agent1生成的IP作品
    cartList: []  // 购物车数据
  }
})
