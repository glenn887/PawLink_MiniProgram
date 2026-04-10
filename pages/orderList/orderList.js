Page({
  data: {
    currentTab: 0,
    orderList: [],
    searchKeyword: '',
    searchResult: [],
    isSearching: false,
    unpaidCount: 0,
    unshippedCount: 0,
    receivedCount: 0,
    uncommentCount: 0
  },

  onLoad(options) {
    if (options.type) {
      this.setData({ currentTab: parseInt(options.type) })
    }
    this.loadOrders()
    this.loadOrderCounts()
  },

  onShow() {
    this.loadOrders()
    this.loadOrderCounts()
  },

  // 返回上一页
  goBack() {
    wx.navigateBack()
  },

  // 切换Tab（当前页面内切换）
  switchTab(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentTab: index, isSearching: false, searchKeyword: '' })
    this.loadOrders()
  },

  // 跳转到单独页面
  switchToPage(e) {
    const type = e.currentTarget.dataset.type
    const pageMap = {
      'unpaid': '/pages/orderUnpaid/orderUnpaid',
      'unshipped': '/pages/orderUnshipped/orderUnshipped',
      'received': '/pages/orderReceived/orderReceived',
      'uncomment': '/pages/orderUncomment/orderUncomment'
    }
    wx.navigateTo({
      url: pageMap[type]
    })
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

  // 加载订单列表
  loadOrders() {
    const allOrders = [
      {
        id: '1001',
        orderId: 'DD20260406001',
        goods: [
          { goodsId: 'g1', image: '/images/goods1.png', name: '文创手机壳 - 限定款', spec: '型号:iPhone14 | 颜色:透明', price: 39.9, num: 1 }
        ],
        totalPrice: 39.9,
        status: 1,
        statusText: '待付款',
        statusClass: 'unpaid',
        createTime: '2026-04-06 10:30',
        address: '北京市朝阳区某某街道1号',
        remark: ''
      },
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
        statusClass: 'unshipped',
        createTime: '2026-04-05 14:20',
        address: '上海市浦东新区某某路100号',
        remark: '请发圆通快递'
      },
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
        statusClass: 'received',
        createTime: '2026-04-03 09:15',
        address: '广州市天河区某某大道50号',
        remark: '',
        expressNo: 'YT1234567890',
        expressName: '圆通快递'
      },
      {
        id: '1004',
        orderId: 'DD20260401004',
        goods: [
          { goodsId: 'g4', image: '/images/goods4.png', name: '文创徽章套装', spec: '套装包含5枚', price: 29.9, num: 1 }
        ],
        totalPrice: 29.9,
        status: 4,
        statusText: '待评价',
        statusClass: 'uncomment',
        createTime: '2026-04-01 16:45',
        address: '深圳市南山区某某科技园',
        remark: ''
      },
      {
        id: '1005',
        orderId: 'DD20260328005',
        goods: [
          { goodsId: 'g5', image: '/images/goods5.png', name: '笔记本套装', spec: 'A5规格 | 精装版', price: 59.9, num: 1 }
        ],
        totalPrice: 59.9,
        status: 5,
        statusText: '已完成',
        statusClass: 'completed',
        createTime: '2026-03-28 11:00',
        address: '杭州市西湖区某某街88号',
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
        statusClass: 'unpaid',
        createTime: '2026-04-06 15:30',
        address: '成都市武侯区某某环路200号',
        remark: ''
      }
    ]

    const { currentTab } = this.data
    let filteredOrders = allOrders

    if (currentTab === 1) {
      filteredOrders = allOrders.filter(o => o.status === 1)
    } else if (currentTab === 2) {
      filteredOrders = allOrders.filter(o => o.status === 2)
    } else if (currentTab === 3) {
      filteredOrders = allOrders.filter(o => o.status === 3)
    } else if (currentTab === 4) {
      filteredOrders = allOrders.filter(o => o.status === 4)
    }

    this.setData({ orderList: filteredOrders })
  },

  // 加载订单数量
  loadOrderCounts() {
    this.setData({
      unpaidCount: 2,
      unshippedCount: 1,
      receivedCount: 1,
      uncommentCount: 1
    })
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
          this.loadOrderCounts()
        }
      }
    })
  },

  // 去付款
  payOrder(e) {
    wx.showToast({ title: '跳转支付', icon: 'none' })
  },

  // 提醒发货
  remindShip(e) {
    wx.showToast({ title: '已提醒商家发货', icon: 'success' })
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
          this.loadOrderCounts()
        }
      }
    })
  },

  // 去评价
  goComment(e) {
    wx.showToast({ title: '跳转评价页面', icon: 'none' })
  },

  // 删除订单
  deleteOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定要删除该订单吗？',
      success: res => {
        if (res.confirm) {
          wx.showToast({ title: '订单已删除', icon: 'success' })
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
