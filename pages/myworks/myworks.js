Page({
  data: {
    workList: [],
    loading: false
  },

  onShow() {
    this.fetchMyWorks();
  },

  // 获取我的作品列表
  fetchMyWorks() {
    this.setData({ loading: true });

    /**
     * TODO: 调用后端接口获取用户被选中并上架的商品
     *
     * 接口说明：
     * - 请求地址：后端提供的获取用户上架作品接口
     * - 请求方法：GET
     * - 请求参数：用户ID或token（根据实际情况）
     *
     * 业务逻辑：
     * - 获取该用户上传图片后，被系统选中并生成动漫IP二次元形象的作品
     * - 只有在商城中上架的作品才会显示在"我的作品"中
     * - 如果商城中没有上架该用户的任何作品，则workList为空，显示空状态
     * - 每个用户的我的作品初始状态为空白，无内容显示
     *
     * 后端返回数据格式示例：
     * {
     *   success: true,
     *   data: [
     *     {
     *       id: 1,
     *       imageUrl: "https://xxx.com/xxx.png",  // 动漫IP二次元形象图片URL
     *       title: "我的动漫IP作品",
     *       createTime: "2026-04-04 10:00:00",
     *       productId: 123  // 商城商品ID（可选）
     *     }
     *   ]
     * }
     *
     * 注意：
     * - 如果用户没有上架作品，返回的data应为空数组 []
     * - 不要返回任何模拟数据，确保初始状态为空白
     */
    wx.request({
      url: 'https://your-api-endpoint.com/api/works/my', // 替换为实际的后端接口地址
      method: 'GET',
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('token'), // 如果需要token认证
        'Content-Type': 'application/json'
      },
      success: (res) => {
        console.log('获取我的作品成功：', res.data);

        if (res.data.success || res.statusCode === 200) {
          this.setData({
            workList: res.data.data || []
          });
        } else {
          wx.showToast({
            title: res.data.message || '获取作品失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        console.error('获取我的作品失败：', err);
        wx.showToast({
          title: '网络错误，请稍后重试',
          icon: 'none'
        });
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  // 预览图片
  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    const urls = this.data.workList.map(item => item.imageUrl);

    wx.previewImage({
      current: urls[index],
      urls: urls
    });
  },

  // 下载图片
  downloadImage(e) {
    const index = e.currentTarget.dataset.index;
    const imageUrl = this.data.workList[index].imageUrl;

    wx.downloadFile({
      url: imageUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              wx.showToast({ title: '保存成功', icon: 'success' });
            },
            fail: () => {
              wx.showToast({ title: '保存失败', icon: 'none' });
            }
          });
        }
      }
    });
  }
});