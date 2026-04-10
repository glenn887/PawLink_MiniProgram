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

  // 加载待评价订单
  loadOrders() {
    const mockOrders = [
      {
        id: '1004',
        orderId: 'DD20260401004',
        goods: [
          { goodsId: 'g4', image: '/images/goods4.png', name: '文创徽章套装', spec: '套装包含5枚', price: 29.9, num: 1 }
        ],
        totalPrice: 29.9,
        status: 4,
        statusText: '待评价',
        createTime: '2026-04-01 16:45',
        address: '深圳市南山区某某科技园',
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

  // 去评价
  goComment(e) {
    wx.showToast({ title: '跳转评价页面', icon: 'none' })
  },

  // 追加评价
  addReview(e) {
    wx.showToast({ title: '追加评价', icon: 'none' })
  },

  // 去逛逛
  goShopping() {
    wx.switchTab({ url: '/pages/mall/mall' })
  }
})
