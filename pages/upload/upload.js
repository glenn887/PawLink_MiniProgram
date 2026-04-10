Page({
  data: {
    imgList: []
  },

  chooseImage() {
    const remainCount = 9 - this.data.imgList.length;
    if (remainCount <= 0) {
      wx.showToast({ title: '最多上传9张', icon: 'none' });
      return;
    }

    wx.chooseImage({
      count: remainCount,
      success: (res) => {
        const newImgList = res.tempFilePaths || [];
        this.setData({
          imgList: [...this.data.imgList, ...newImgList]
        });
        wx.showToast({ title: '图片已选择', icon: 'success' });
      }
    });
  },

  deleteImage(e) {
    console.log('删除按钮点击事件触发', e);
    const index = e.currentTarget.dataset.index;
    console.log('要删除的索引：', index);
    console.log('当前图片列表：', this.data.imgList);

    if (index !== undefined && index >= 0 && index < this.data.imgList.length) {
      const imgList = [...this.data.imgList];
      imgList.splice(index, 1);
      this.setData({
        imgList: imgList
      }, () => {
        console.log('删除后的图片列表：', this.data.imgList);
        wx.showToast({ title: '删除成功', icon: 'success' });
      });
    } else {
      console.error('索引无效：', index);
    }
  },

  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.imgList[index],
      urls: this.data.imgList
    });
  },

  continueUpload() {
    this.chooseImage();
  },

  confirmUpload() {
    if (this.data.imgList.length === 0) {
      wx.showToast({ title: '请先选择图片', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '上传中...' });

    // TODO: 调用后端接口上传图片
    console.log('准备上传的图片列表：', this.data.imgList);

    // 模拟上传成功
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '上传成功', icon: 'success' });

      // 清空图片列表
      this.setData({ imgList: [] });

      // 返回上一页
      wx.navigateBack();
    }, 1000);
  }
});