Page({
  data: {
    collectList: []
  },

  onShow() {
    this.loadCollectList();
  },

  // 加载收藏列表
  loadCollectList() {
    const collectList = wx.getStorageSync('collectList') || [];
    this.setData({ collectList });
  },

  // 跳转商品详情
  toDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/goodsDetail/goodsDetail?id=' + id
    });
  },

  // 删除收藏
  deleteCollect(e) {
    const id = e.currentTarget.dataset.id;
    let collectList = wx.getStorageSync('collectList') || [];
    collectList = collectList.filter(item => String(item.id) !== String(id));
    wx.setStorageSync('collectList', collectList);
    this.setData({ collectList });
    wx.showToast({
      title: '已取消收藏',
      icon: 'success'
    });
  }
});
