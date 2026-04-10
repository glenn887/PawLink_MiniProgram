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

  // 加载待发货订单
  loadOrders() {
    const mockOrders = [
      {
        id: '1002',
        orderId: 'DD20260405002',
        goods: [
          { goodsId: 'g2', image: '/images/goods2.png', name: 'PawVersion文创T恤', spec: '尺码:M | 颜色:白色', price: 89.9, num: 1 },
          { goodsId: 'g2b', image: '/images/goods2b.png', name: '文创贴纸套装', spec: '规格:20张/套', price: 9.9, num: 2 }
        ],
        totalPrice: 109.7,
        status: 2,
        statusText: '待发货',
        createTime: '2026-04-05 14:20',
        address: '上海市浦东新区某某路100号',
        remark: '请发圆通快递'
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

  // 提醒发货
  remindShip(e) {
    wx.showToast({ title: '已提醒商家发货', icon: 'success' })
  },

  // 去逛逛
  goShopping() {
    wx.switchTab({ url: '/pages/mall/mall' })
  }
})
