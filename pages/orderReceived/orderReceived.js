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

  // 加载待收货订单
  loadOrders() {
    const mockOrders = [
      {
        id: '1003',
        orderId: 'DD20260403003',
        goods: [
          { goodsId: 'g3', image: '/images/goods3.png', name: '创意帆布包', spec: '规格:标准版', price: 49.9, num: 2 },
          { goodsId: 'g3b', image: '/images/goods3b.png', name: '文创笔记本', spec: '规格:A5精装版', price: 29.9, num: 1 }
        ],
        totalPrice: 129.7,
        status: 3,
        statusText: '待收货',
        createTime: '2026-04-03 09:15',
        address: '广州市天河区某某大道50号',
        remark: '',
        expressNo: 'YT1234567890',
        expressName: '圆通快递'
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

  // 查看物流
  viewLogistics(e) {
    wx.showToast({ title: '查看物流信息', icon: 'none' })
  },

  // 确认收货
  confirmReceive(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确认已收到货物？',
      success: res => {
        if (res.confirm) {
          wx.showToast({ title: '已确认收货', icon: 'success' })
          this.loadOrders()
        }
      }
    })
  },

  // 去逛逛
  goShopping() {
    wx.switchTab({ url: '/pages/mall/mall' })
  }
})
