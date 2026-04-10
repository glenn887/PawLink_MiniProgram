Page({
  data: {
    categoryList: ["帆布包", "马克杯", "吧唧", "我的收藏"],
    activeCategory: "帆布包",
    goodsList: [],
    allGoods: [],
    cartNum: 0
  },
  onLoad() {
    this.initAllGoods();
    this.updateGoodsList(this.data.activeCategory);
    this.loadCartNum();
  },
  onShow() {
    this.loadCartNum();
    // 如果当前在"我的收藏"分类，刷新收藏列表
    if (this.data.activeCategory === '我的收藏') {
      this.updateGoodsList('我的收藏');
    }
  },
  loadCartNum() {
    const cartData = wx.getStorageSync('cartData') || [];
    const cartNum = cartData.reduce((sum, item) => sum + item.num, 0);
    this.setData({ cartNum });
  },
  initAllGoods() {
    // 初始化所有商品数据
    const allGoods = [
      // 帆布包分类
      { id: 1, name: "猫咪IP帆布包", price: 59, pic: "/images/goods1.png", category: "帆布包", sales: 2580 },
      { id: 2, name: "狗狗IP帆布包", price: 69, pic: "/images/goods1.png", category: "帆布包", sales: 1890 },
      { id: 3, name: "兔子IP帆布包", price: 59, pic: "/images/goods1.png", category: "帆布包", sales: 2150 },
      { id: 4, name: "狐狸IP帆布包", price: 79, pic: "/images/goods1.png", category: "帆布包", sales: 3200 },
      { id: 5, name: "熊猫IP帆布包", price: 65, pic: "/images/goods1.png", category: "帆布包", sales: 2650 },
      { id: 6, name: "兔子IP帆布包", price: 59, pic: "/images/goods1.png", category: "帆布包", sales: 1780 },
      { id: 7, name: "老虎IP帆布包", price: 69, pic: "/images/goods1.png", category: "帆布包", sales: 2340 },
      { id: 8, name: "狮子IP帆布包", price: 75, pic: "/images/goods1.png", category: "帆布包", sales: 1950 },
      { id: 9, name: "大象IP帆布包", price: 62, pic: "/images/goods1.png", category: "帆布包", sales: 2080 },
      { id: 10, name: "长颈鹿IP帆布包", price: 72, pic: "/images/goods1.png", category: "帆布包", sales: 1890 },

      // 马克杯分类
      { id: 11, name: "萌犬马克杯", price: 39, pic: "/images/goods2.png", category: "马克杯", sales: 3450 },
      { id: 12, name: "兔子马克杯", price: 35, pic: "/images/goods2.png", category: "马克杯", sales: 2980 },
      { id: 13, name: "狐狸马克杯", price: 42, pic: "/images/goods2.png", category: "马克杯", sales: 2890 },
      { id: 14, name: "熊猫马克杯", price: 38, pic: "/images/goods2.png", category: "马克杯", sales: 3120 },
      { id: 15, name: "老虎马克杯", price: 45, pic: "/images/goods2.png", category: "马克杯", sales: 2670 },
      { id: 16, name: "狮子马克杯", price: 40, pic: "/images/goods2.png", category: "马克杯", sales: 2780 },
      { id: 17, name: "大象马克杯", price: 36, pic: "/images/goods2.png", category: "马克杯", sales: 2450 },
      { id: 18, name: "长颈鹿马克杯", price: 41, pic: "/images/goods2.png", category: "马克杯", sales: 2340 },
      { id: 19, name: "猫鼬马克杯", price: 37, pic: "/images/goods2.png", category: "马克杯", sales: 2230 },
      { id: 20, name: "袋鼠马克杯", price: 44, pic: "/images/goods2.png", category: "马克杯", sales: 2560 },

      // 吧唧徽章分类
      { id: 21, name: "橘猫吧唧徽章", price: 19, pic: "/images/goods3.png", category: "吧唧", sales: 4120 },
      { id: 22, name: "狐狸吧唧徽章", price: 15, pic: "/images/goods3.png", category: "吧唧", sales: 3890 },
      { id: 23, name: "熊猫吧唧徽章", price: 18, pic: "/images/goods3.png", category: "吧唧", sales: 4350 },
      { id: 24, name: "老虎吧唧徽章", price: 20, pic: "/images/goods3.png", category: "吧唧", sales: 3670 },
      { id: 25, name: "狮子吧唧徽章", price: 16, pic: "/images/goods3.png", category: "吧唧", sales: 3540 },
      { id: 26, name: "大象吧唧徽章", price: 17, pic: "/images/goods3.png", category: "吧唧", sales: 3280 },
      { id: 27, name: "长颈鹿吧唧徽章", price: 19, pic: "/images/goods3.png", category: "吧唧", sales: 3150 },
      { id: 28, name: "猫鼬吧唧徽章", price: 14, pic: "/images/goods3.png", category: "吧唧", sales: 2980 },
      { id: 29, name: "袋鼠吧唧徽章", price: 21, pic: "/images/goods3.png", category: "吧唧", sales: 2850 },
      { id: 30, name: "考拉吧唧徽章", price: 15, pic: "/images/goods3.png", category: "吧唧", sales: 2760 }
    ];

    this.setData({ allGoods });
    // 保存商品数据到本地存储，供首页使用
    wx.setStorageSync('mallAllGoods', allGoods);
  },
  switchCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ activeCategory: category });
    this.updateGoodsList(category);
  },
  updateGoodsList(category) {
    let filteredGoods;
    if (category === '我的收藏') {
      // 我的收藏从本地存储获取
      filteredGoods = wx.getStorageSync('collectList') || [];
    } else {
      filteredGoods = this.data.allGoods.filter(item => item.category === category);
    }
    this.setData({ goodsList: filteredGoods });
  },
  toDetail(e) { wx.navigateTo({ url: `/pages/goodsDetail/goodsDetail?id=${e.currentTarget.dataset.id}` }) },
  toCart() { wx.navigateTo({ url: "/pages/cart/cart" }) }
});