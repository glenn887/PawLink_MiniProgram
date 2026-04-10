Page({
  data: { 
    goods: {},
    isCollected: false
  },
  onLoad(options) {
    /**
     * TODO: 调用后端接口获取商品详情
     *
     * 接口说明：
     * - 请求地址：后端提供的商品详情接口
     * - 请求方法：GET
     * - 请求参数：商品ID
     *
     * 业务逻辑：
     * - 后端根据商品ID返回完整的商品信息
     * - 包括商品图片（后端生成的商品图片）、名称、价格、商品介绍等
     * - 商品介绍可以包含文字描述或海报图片
     *
     * 后端返回数据格式示例：
     * {
     *   success: true,
     *   data: {
     *     id: "123",
     *     name: "猫咪IP帆布包",
     *     price: 59,
     *     pic: "https://your-backend.com/generated-images/xxx.png",  // 后端生成的商品图片URL
     *     desc: "这是一款精美的猫咪IP帆布包...",  // 商品文字介绍（可选）
     *     descPoster: "https://your-backend.com/poster-images/xxx.png",  // 商品海报图片URL（可选）
     *     category: "帆布包"
     *   }
     * }
     *
     * 注意：
     * - desc字段：商品的文字介绍，可以为空字符串
     * - descPoster字段：商品海报图片URL，可以为空字符串
     * - 两者可以同时存在，也可以只存在其中一个
     * - 如果两者都存在，先显示海报，再显示文字介绍
     */

    // 模拟从后端获取商品详情
    this.fetchGoodsDetail(options.id);
  },

  onShow() {
    // 检查当前商品是否已收藏
    this.checkCollected();
  },

  // 从后端获取商品详情
  fetchGoodsDetail(goodsId) {
    wx.showLoading({ title: '加载中...' });

    wx.request({
      url: 'https://your-api-endpoint.com/api/goods/detail', // 替换为实际的后端接口地址
      method: 'GET',
      data: {
        id: goodsId
      },
      header: {
        'Content-Type': 'application/json'
      },
      success: (res) => {
        console.log('获取商品详情成功：', res.data);

        if (res.data.success || res.statusCode === 200) {
          this.setData({
            goods: res.data.data
          });
        } else {
          wx.showToast({
            title: res.data.message || '获取商品详情失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        console.error('获取商品详情失败：', err);

        // 先尝试从本地存储获取商品数据
        const mallAllGoods = wx.getStorageSync('mallAllGoods') || [];
        const targetGoods = mallAllGoods.find(item => String(item.id) === String(goodsId));

        if (targetGoods) {
          // 如果在本地存储中找到了商品，使用本地数据
          this.setData({
            goods: {
              ...targetGoods,
              desc: targetGoods.desc || `这是一款精美的${targetGoods.name}，采用优质材料制作，印有可爱的二次元形象，既实用又时尚。适合日常使用，是您的理想选择。`,
              descPoster: targetGoods.descPoster || ""
            }
          }, () => {
            this.checkCollected();
          });
        } else {
          // 如果本地也找不到，使用默认模拟数据
          this.setData({
            goods: {
              id: goodsId,
              name: "猫咪IP帆布包",
              price: 59,
              pic: "/images/goods1.png",
              desc: "这是一款精美的猫咪IP帆布包，采用优质材料制作，印有可爱的二次元猫咪形象，既实用又时尚。容量适中，适合日常使用，无论是上学、上班还是出游，都是不错的选择。",
              descPoster: "",
              category: "帆布包"
            }
          }, () => {
            this.checkCollected();
          });
        }

        wx.showToast({
          title: '使用本地数据（请接入后端接口）',
          icon: 'none'
        });
      },
      complete: () => {
        wx.hideLoading();
      }
    });
  },

  addToCart() {
    // 获取当前购物车数据
    const cartData = wx.getStorageSync('cartData') || [];

    // 查找商品是否已在购物车中（使用字符串比较确保类型一致）
    const currentGoodsId = String(this.data.goods.id);
    const existingIndex = cartData.findIndex(item => String(item.id) === currentGoodsId);

    if (existingIndex !== -1) {
      // 如果已存在，增加数量
      cartData[existingIndex].num++;
      // 同时也设置为选中状态
      cartData[existingIndex].selected = true;
    } else {
      // 如果不存在，添加新商品
      cartData.push({
        ...this.data.goods,
        id: currentGoodsId,  // 确保ID类型一致
        num: 1,
        selected: true
      });
    }

    // 保存到本地存储
    wx.setStorageSync('cartData', cartData);

    // 提示用户
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  // 预览商品图片
  previewImage() {
    if (!this.data.goods.pic) return;

    wx.previewImage({
      current: this.data.goods.pic,
      urls: [this.data.goods.pic]
    });
  },

  // 预览海报图片
  previewPoster() {
    if (!this.data.goods.descPoster) return;

    wx.previewImage({
      current: this.data.goods.descPoster,
      urls: [this.data.goods.descPoster]
    });
  },

  // 立即购买
  buyNow() {
    // 将当前商品信息临时存储
    const tempGoods = {
      ...this.data.goods,
      id: String(this.data.goods.id),  // 确保ID类型一致
      num: 1
    };
    wx.setStorageSync('tempBuyGoods', tempGoods);

    // 跳转到结算页面
    wx.navigateTo({
      url: '/pages/checkout/checkout?from=detail'
    });
  },

  // 检查商品是否已收藏
  checkCollected() {
    const goodsId = this.data.goods.id;
    if (!goodsId) return;

    const collectList = wx.getStorageSync('collectList') || [];
    const isCollected = collectList.some(item => String(item.id) === String(goodsId));
    this.setData({ isCollected });
  },

  // 切换收藏状态
  toggleCollect() {
    const goodsId = String(this.data.goods.id);
    let collectList = wx.getStorageSync('collectList') || [];
    
    const existIndex = collectList.findIndex(item => String(item.id) === goodsId);
    
    if (existIndex !== -1) {
      // 已收藏，取消收藏
      collectList.splice(existIndex, 1);
      wx.showToast({
        title: '已取消收藏',
        icon: 'success'
      });
    } else {
      // 未收藏，添加收藏
      collectList.push({
        ...this.data.goods,
        id: goodsId
      });
      wx.showToast({
        title: '收藏成功',
        icon: 'success'
      });
    }
    
    wx.setStorageSync('collectList', collectList);
    this.setData({ isCollected: existIndex === -1 });
  }
});