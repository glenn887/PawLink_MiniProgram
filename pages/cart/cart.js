Page({
  data: {
    cartList: [],
    totalPrice: 0,
    totalNum: 0,
    allSelected: false
  },

  onLoad() {
    this.loadCartData();
  },

  onShow() {
    this.loadCartData();
  },

  // 加载购物车数据
  loadCartData() {
    const cartData = wx.getStorageSync('cartData') || [];
    // 确保每个商品都有 selected 属性
    const processedCartData = cartData.map(item => ({
      ...item,
      selected: item.selected !== undefined ? item.selected : false
    }));
    this.setData({ cartList: processedCartData }, () => {
      this.calculateTotal();
    });
  },

  // 选择/取消选择商品
  selectItem(e) {
    const index = e.currentTarget.dataset.index;
    const cartList = this.data.cartList;
    cartList[index].selected = !cartList[index].selected;

    // 检查是否全选
    const allSelected = cartList.every(item => item.selected);

    this.setData({
      cartList,
      allSelected
    }, () => {
      this.calculateTotal();
      this.saveCartData();
    });
  },

  // 全选/取消全选
  selectAll() {
    const allSelected = !this.data.allSelected;
    const cartList = this.data.cartList.map(item => ({
      ...item,
      selected: allSelected
    }));

    this.setData({
      cartList,
      allSelected
    }, () => {
      this.calculateTotal();
      this.saveCartData();
    });
  },

  // 修改数量
  changeNum(e) {
    const { index, type } = e.currentTarget.dataset;
    const cartList = this.data.cartList;

    if (type === 'minus') {
      if (cartList[index].num > 1) {
        cartList[index].num--;
      }
    } else {
      cartList[index].num++;
    }

    this.setData({ cartList }, () => {
      this.calculateTotal();
      this.saveCartData();
    });
  },

  // 删除商品
  deleteItem(e) {
    const index = e.currentTarget.dataset.index;
    const cartList = this.data.cartList;

    wx.showModal({
      title: '提示',
      content: '确定要删除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          cartList.splice(index, 1);
          this.setData({ cartList }, () => {
            this.calculateTotal();
            this.saveCartData();
            wx.showToast({ title: '删除成功', icon: 'success' });
          });
        }
      }
    });
  },

  // 计算总价和总数
  calculateTotal() {
    let totalPrice = 0;
    let totalNum = 0;

    this.data.cartList.forEach(item => {
      if (item.selected) {
        totalPrice += item.price * item.num;
        totalNum += item.num;
      }
    });

    this.setData({
      totalPrice: totalPrice.toFixed(2),
      totalNum
    });
  },

  // 保存购物车数据到本地存储
  saveCartData() {
    wx.setStorageSync('cartData', this.data.cartList);
  },

  // 结算
  checkout() {
    if (this.data.totalNum === 0) {
      wx.showToast({ title: '请选择要结算的商品', icon: 'none' });
      return;
    }

    // 跳转到结算页面
    wx.navigateTo({
      url: '/pages/checkout/checkout?from=cart'
    });
  },

  // 添加商品到购物车（供其他页面调用）
  addToCart(goods) {
    const cartList = this.data.cartList;
    const existingIndex = cartList.findIndex(item => item.id === goods.id);

    if (existingIndex !== -1) {
      cartList[existingIndex].num++;
    } else {
      cartList.push({
        ...goods,
        num: 1,
        selected: true
      });
    }

    this.setData({ cartList }, () => {
      this.calculateTotal();
      this.saveCartData();
      wx.showToast({ title: '已加入购物车', icon: 'success' });
    });
  },

  // 跳转到商城
  gotoMall() {
    wx.switchTab({ url: '/pages/mall/mall' });
  }
});