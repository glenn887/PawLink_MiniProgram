Page({
  data: {
    addressInfo: {},
    savedAddresses: [],
    selectedAddressIndex: -1,
    showAddressModal: false,
    newAddress: {
      name: '',
      phone: '',
      address: ''
    },
    orderGoods: [],
    goodsAmount: 0,
    shippingFee: 0,
    discountAmount: 0,
    totalAmount: 0,
    paymentMethod: 'wechat'
  },

  onLoad(options) {
    // 加载已保存的地址
    this.loadSavedAddresses();

    // 加载上次使用的地址
    this.loadLastUsedAddress();

    // 判断是从商品详情页还是购物车进入
    if (options.from === 'detail') {
      // 从商品详情页立即购买进入
      this.loadGoodsDetail();
    } else if (options.from === 'cart') {
      // 从购物车结算进入
      this.loadCartGoods();
    }
  },

  // 加载已保存的地址列表
  loadSavedAddresses() {
    const savedAddresses = wx.getStorageSync('savedAddresses') || [];
    this.setData({ savedAddresses });
  },

  // 加载上次使用的地址
  loadLastUsedAddress() {
    const lastAddress = wx.getStorageSync('lastUsedAddress');
    if (lastAddress) {
      this.setData({ addressInfo: lastAddress });
    }
  },

  // 打开地址选择弹窗
  openAddressModal() {
    this.setData({ showAddressModal: true });
  },

  // 关闭地址选择弹窗
  closeAddressModal() {
    this.setData({ showAddressModal: false });
  },

  // 选择已保存的地址
  selectSavedAddress(e) {
    const index = e.currentTarget.dataset.index;
    const address = this.data.savedAddresses[index];
    this.setData({
      selectedAddressIndex: index,
      newAddress: {
        name: address.name,
        phone: address.phone,
        address: address.address
      }
    });
  },

  // 输入收件人姓名
  onInputName(e) {
    this.setData({
      'newAddress.name': e.detail.value
    });
  },

  // 输入电话
  onInputPhone(e) {
    this.setData({
      'newAddress.phone': e.detail.value
    });
  },

  // 输入地址
  onInputAddress(e) {
    this.setData({
      'newAddress.address': e.detail.value
    });
  },

  // 定位获取地址
  getLocation() {
    wx.showLoading({ title: '定位中...' });

    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        console.log('定位成功：', res);

        // 使用腾讯地图逆地址解析（需要引入腾讯地图SDK或使用腾讯地图API）
        // 这里模拟获取到的地址
        setTimeout(() => {
          wx.hideLoading();
          const mockAddress = '广东省深圳市南山区科技园';

          this.setData({
            'newAddress.address': this.data.newAddress.address || mockAddress
          });

          wx.showToast({
            title: '定位成功',
            icon: 'success'
          });

          /**
           * TODO: 实际项目中需要调用腾讯地图逆地址解析接口
           *
           * 示例代码：
           * // 引入腾讯地图SDK
           * const QQMapWX = require('../../libs/qqmap-wx-jssdk.js');
           * const qqmapsdk = new QQMapWX({
           *   key: '您的腾讯地图key'
           * });
           *
           * qqmapsdk.reverseGeocoder({
           *   location: {
           *     latitude: res.latitude,
           *     longitude: res.longitude
           *   },
           *   success: (addressRes) => {
           *     this.setData({
           *       'newAddress.address': addressRes.result.address
           *     });
           *   }
           * });
           */
        }, 1000);
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('定位失败：', err);
        wx.showModal({
          title: '定位失败',
          content: '请检查位置权限或手动输入地址',
          showCancel: false
        });
      }
    });
  },

  // 确认地址
  confirmAddress() {
    const { newAddress, savedAddresses, selectedAddressIndex } = this.data;

    // 验证必填项
    if (!newAddress.name) {
      wx.showToast({ title: '请输入收件人姓名', icon: 'none' });
      return;
    }

    if (!newAddress.phone) {
      wx.showToast({ title: '请输入联系电话', icon: 'none' });
      return;
    }

    // 验证手机号格式
    if (!/^1\d{10}$/.test(newAddress.phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    if (!newAddress.address) {
      wx.showToast({ title: '请输入详细地址', icon: 'none' });
      return;
    }

    // 判断是否是已选择的保存地址
    if (selectedAddressIndex >= 0) {
      // 使用已保存的地址
      const selectedAddress = savedAddresses[selectedAddressIndex];
      this.setData({
        addressInfo: selectedAddress,
        showAddressModal: false
      });
      this.saveLastUsedAddress(selectedAddress);
      return;
    }

    // 判断是否是新建地址
    const isNewAddress = !savedAddresses.some(addr =>
      addr.name === newAddress.name &&
      addr.phone === newAddress.phone &&
      addr.address === newAddress.address
    );

    if (isNewAddress) {
      // 询问是否保存新地址
      wx.showModal({
        title: '保存地址',
        content: '是否保存此地址到地址簿？',
        success: (res) => {
          if (res.confirm) {
            // 保存新地址
            const newSavedAddress = {
              id: Date.now(),
              ...newAddress
            };
            savedAddresses.unshift(newSavedAddress);
            wx.setStorageSync('savedAddresses', savedAddresses);
          }

          // 设置当前使用的地址
          this.setData({
            addressInfo: { ...newAddress },
            showAddressModal: false,
            selectedAddressIndex: -1
          });
          this.saveLastUsedAddress(newAddress);
        }
      });
    } else {
      // 地址已存在，直接使用
      this.setData({
        addressInfo: { ...newAddress },
        showAddressModal: false,
        selectedAddressIndex: -1
      });
      this.saveLastUsedAddress(newAddress);
    }
  },

  // 保存上次使用的地址
  saveLastUsedAddress(address) {
    wx.setStorageSync('lastUsedAddress', address);
  },

  // 从商品详情页加载商品
  loadGoodsDetail() {
    // 获取临时存储的商品数据（从商品详情页传递过来）
    const tempGoods = wx.getStorageSync('tempBuyGoods');
    if (tempGoods) {
      const goodsAmount = (tempGoods.price * tempGoods.num).toFixed(2);
      this.setData({
        orderGoods: [tempGoods],
        goodsAmount
      }, () => {
        this.calculateTotal();
      });
      // 清除临时数据
      wx.removeStorageSync('tempBuyGoods');
    } else {
      wx.showToast({
        title: '商品信息异常',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  // 从购物车加载已选商品
  loadCartGoods() {
    const cartData = wx.getStorageSync('cartData') || [];
    // 只加载已选中的商品
    const selectedGoods = cartData.filter(item => item.selected);

    if (selectedGoods.length === 0) {
      wx.showToast({
        title: '请选择要结算的商品',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    let goodsAmount = 0;
    selectedGoods.forEach(item => {
      goodsAmount += item.price * item.num;
    });

    this.setData({
      orderGoods: selectedGoods,
      goodsAmount: goodsAmount.toFixed(2)
    }, () => {
      this.calculateTotal();
    });
  },

  // 选择支付方式
  selectPayment(e) {
    const method = e.currentTarget.dataset.method;
    this.setData({
      paymentMethod: method
    });
  },

  // 计算总金额
  calculateTotal() {
    const { goodsAmount, shippingFee, discountAmount } = this.data;
    const totalAmount = (parseFloat(goodsAmount) + shippingFee - discountAmount).toFixed(2);
    this.setData({
      totalAmount
    });
  },

  // 处理支付
  handlePay() {
    if (!this.data.addressInfo.name) {
      wx.showToast({
        title: '请选择收货地址',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '确认支付',
      content: `支付金额：¥${this.data.totalAmount}`,
      confirmText: '确认支付',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          this.doPay();
        }
      }
    });
  },

  // 执行支付
  doPay() {
    wx.showLoading({ title: '支付中...' });

    /**
     * TODO: 调用微信支付接口
     *
     * 接口说明：
     * - 首先调用后端接口创建订单，获取支付参数
     * - 然后调用微信支付接口完成支付
     *
     * 后端返回数据格式示例：
     * {
     *   orderId: "20240404001",
     *   timeStamp: "1712200000",
     *   nonceStr: "abc123",
     *   package: "prepay_id=wx123456789",
     *   signType: "MD5",
     *   paySign: "signature"
     * }
     *
     * 调用微信支付示例：
     * wx.requestPayment({
     *   timeStamp: res.data.timeStamp,
     *   nonceStr: res.data.nonceStr,
     *   package: res.data.package,
     *   signType: res.data.signType,
     *   paySign: res.data.paySign,
     *   success: () => { 支付成功 },
     *   fail: () => { 支付失败 }
     * })
     */

    // 模拟支付过程
    setTimeout(() => {
      wx.hideLoading();
      wx.showModal({
        title: '支付成功',
        content: '订单支付完成，即将跳转到订单详情',
        showCancel: false,
        success: () => {
          // 清空购物车中的已选商品
          this.clearCartGoods();
          // 跳转到订单列表或首页
          wx.switchTab({
            url: '/pages/mall/mall'
          });
        }
      });
    }, 1500);
  },

  // 清空购物车中的已选商品
  clearCartGoods() {
    const cartData = wx.getStorageSync('cartData') || [];
    // 过滤掉未选中的商品（或者清空全部，根据需求）
    const remainingGoods = cartData.filter(item => !item.selected);
    wx.setStorageSync('cartData', remainingGoods);
  }
});
