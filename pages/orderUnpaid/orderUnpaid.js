Page({
  data: {
    orderList: [],
    searchKeyword: '',
    searchResult: [],
    isSearching: false
  },

  onLoad() {
    this.loadOrders()
  },

  onShow() {
    this.loadOrders()
  },

  // 返回上一页
  goBack() {
    wx.navigateBack()
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  // 执行搜索
  onSearch() {
    const { searchKeyword, orderList } = this.data
    if (!searchKeyword.trim()) {
      this.setData({ isSearching: false, searchResult: [] })
      return
    }
    
    const keyword = searchKeyword.toLowerCase()
    const result = orderList.filter(order => {
      // 搜索商品名称、规格
      const goodsMatch = order.goods.some(g => 
        g.name.toLowerCase().includes(keyword) ||
        g.spec.toLowerCase().includes(keyword)
      )
      // 搜索订单号
      const orderMatch = order.orderId.toLowerCase().includes(keyword)
      return goodsMatch || orderMatch
    })
    
    this.setData({ isSearching: true, searchResult: result })
  },

  // 清除搜索
  clearSearch() {
    this.setData({ searchKeyword: '', searchResult: [], isSearching: false })
  },

  // 加载待付款订单
  loadOrders() {
    const mockOrders = [
      {
        id: '1001',
        orderId: 'DD20260406001',
        goods: [
          { goodsId: 'g1', image: '/images/goods1.png', name: '文创手机壳 - 限定款', spec: '型号:iPhone14 | 颜色:透明', price: 39.9, num: 1 }
        ],
        totalPrice: 39.9,
        status: 1,
        statusText: '待付款',
        createTime: '2026-04-06 10:30',
        address: '北京市朝阳区某某街道1号',
        remark: ''
      },
      {
        id: '1006',
        orderId: 'DD20260406006',
        goods: [
          { goodsId: 'g6', image: '/images/goods6.png', name: '限定版手机壳 - 熊猫主题', spec: '型号:iPhone15 | 图案:熊猫', price: 49.9, num: 1 },
          { goodsId: 'g6b', image: '/images/goods6b.png', name: '卡通钥匙扣', spec: '材质:合金 | 尺寸:中号', price: 15.9, num: 3 }
        ],
        totalPrice: 97.6,
        status: 1,
        statusText: '待付款',
        createTime: '2026-04-06 15:30',
        address: '成都市武侯区某某环路200号',
        remark: ''
      }
    ]
    this.setData({ orderList: mockOrders })
  },

  // 查看订单详情
  goOrderDetail(e) {
    const order = e.currentTarget.dataset.order
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?orderId=${order.id}`
    })
  },

  // 取消订单
  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定要取消该订单吗？',
      success: res => {
        if (res.confirm) {
          wx.showToast({ title: '订单已取消', icon: 'success' })
          this.loadOrders()
        }
      }
    })
  },

  // 去付款
  payOrder(e) {
    wx.showToast({ title: '跳转支付页面', icon: 'none' })
  },

  // 去逛逛
  goShopping() {
    wx.switchTab({ url: '/pages/mall/mall' })
  }
})
